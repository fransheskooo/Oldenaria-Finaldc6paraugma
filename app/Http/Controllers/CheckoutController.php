<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreOrderRequest;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\ShippingAddress;
use App\Services\CartService;
use App\Services\OrderNumberService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function create(Request $request, CartService $cartService): Response
    {
        $cart = $cartService->getOrCreate($request);
        $cart->load('items.product.brand', 'items.product.images');

        if ($cart->items->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        return Inertia::render('Checkout/Index', [
            'checkout' => [
                'items' => $cart->items->map(fn ($item) => [
                    'id' => $item->id,
                    'name' => $item->product->name,
                    'quantity' => $item->quantity,
                    'line_total' => round($item->quantity * $item->unit_price, 2),
                ]),
                'totals' => $cartService->totals($cart),
                'customer' => [
                    'name' => $request->user()->name,
                    'phone' => $request->user()->phone,
                    'email' => $request->user()->email,
                ],
            ],
        ]);
    }

    public function store(
        StoreOrderRequest $request,
        CartService $cartService,
        OrderNumberService $orderNumberService
    ) {
        $cart = $cartService->getOrCreate($request);
        $cart->load('items.product.inventory', 'items.product.brand');

        if ($cart->items->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        foreach ($cart->items as $item) {
            $inventory = $item->product->inventory;
            if (! $inventory || $inventory->quantity < $item->quantity) {
                return back()->with('error', "Insufficient stock for {$item->product->name}.");
            }
        }

        $totals = $cartService->totals($cart);

        $order = DB::transaction(function () use ($request, $cart, $totals, $orderNumberService) {
            $address = ShippingAddress::create([
                'user_id' => $request->user()->id,
                ...$request->safe()->only([
                    'full_name',
                    'phone_number',
                    'address_line',
                    'city',
                    'province',
                    'postal_code',
                    'delivery_notes',
                ]),
            ]);

            $order = Order::create([
                'user_id' => $request->user()->id,
                'shipping_address_id' => $address->id,
                'order_number' => $orderNumberService->generate(),
                'payment_method' => $request->string('payment_method')->toString(),
                'status' => 'pending',
                'subtotal' => $totals['subtotal'],
                'shipping_amount' => $totals['shipping'],
                'discount_amount' => $totals['discount'],
                'total_amount' => $totals['total'],
                'notes' => $request->string('delivery_notes')->toString(),
            ]);

            foreach ($cart->items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'product_name' => $item->product->name,
                    'brand_name' => $item->product->brand?->name,
                    'compatibility' => $item->product->compatibility,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'line_total' => $item->quantity * $item->unit_price,
                    'customization_note' => $item->customization_note,
                    'customization_image_path' => $item->customization_image_path,
                ]);

                $inventory = $item->product->inventory;
                $remaining = max(0, $inventory->quantity - $item->quantity);
                $inventory->update([
                    'quantity' => $remaining,
                    'is_available' => $remaining > 0,
                ]);
            }

            $cart->items()->delete();

            return $order;
        });

        return redirect()->route('orders.confirmation', $order)->with('success', 'Order placed successfully.');
    }

    public function confirmation(Request $request, Order $order): Response
    {
        abort_unless($request->user()?->id === $order->user_id || $request->user()?->isAdmin(), 403);
        $order->load('items');

        return Inertia::render('Checkout/Confirmation', [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => $order->status,
                'items_count' => $order->items->sum('quantity'),
                'total_paid' => (float) $order->total_amount,
            ],
        ]);
    }
}
