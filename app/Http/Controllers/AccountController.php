<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AccountController extends Controller
{
    public function profile(Request $request): Response
    {
        return Inertia::render('Account/Profile', [
            'profile' => [
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'phone' => $request->user()->phone,
            ],
        ]);
    }

    public function updateProfile(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($request->user()->id)],
            'phone' => ['nullable', 'string', 'max:50'],
        ]);

        $request->user()->update($validated);

        return back()->with('success', 'Profile updated.');
    }

    public function orders(Request $request): Response
    {
        $orders = $request->user()->orders()->with('items')->latest()->paginate(8);

        return Inertia::render('Account/Orders', [
            'orders' => [
                'data' => $orders->getCollection()->map(fn (Order $order) => [
                    'id' => $order->id,
                    'order_number' => $order->order_number,
                    'status' => $order->status,
                    'total_amount' => (float) $order->total_amount,
                    'items_count' => $order->items->sum('quantity'),
                    'created_at' => $order->created_at->toDateString(),
                ]),
                'meta' => [
                    'current_page' => $orders->currentPage(),
                    'last_page' => $orders->lastPage(),
                    'links' => $orders->linkCollection(),
                ],
            ],
        ]);
    }

    public function order(Request $request, Order $order): Response
    {
        abort_unless($request->user()->id === $order->user_id, 403);
        $order->load('items', 'shippingAddress');

        return Inertia::render('Account/OrderShow', [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => $order->status,
                'payment_method' => $order->payment_method,
                'subtotal' => (float) $order->subtotal,
                'shipping_amount' => (float) $order->shipping_amount,
                'discount_amount' => (float) $order->discount_amount,
                'total_amount' => (float) $order->total_amount,
                'created_at' => $order->created_at->toDayDateTimeString(),
                'items' => $order->items->map(fn ($item) => [
                    'id' => $item->id,
                    'product_name' => $item->product_name,
                    'brand_name' => $item->brand_name,
                    'compatibility' => $item->compatibility,
                    'quantity' => $item->quantity,
                    'unit_price' => (float) $item->unit_price,
                    'line_total' => (float) $item->line_total,
                ]),
                'shipping_address' => [
                    'full_name' => $order->shippingAddress->full_name,
                    'phone_number' => $order->shippingAddress->phone_number,
                    'address_line' => $order->shippingAddress->address_line,
                    'city' => $order->shippingAddress->city,
                    'province' => $order->shippingAddress->province,
                    'postal_code' => $order->shippingAddress->postal_code,
                    'delivery_notes' => $order->shippingAddress->delivery_notes,
                ],
            ],
        ]);
    }
}
