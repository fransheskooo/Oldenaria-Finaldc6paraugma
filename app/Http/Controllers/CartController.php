<?php

namespace App\Http\Controllers;

use App\Http\Requests\AddToCartRequest;
use App\Http\Requests\UpdateCartItemRequest;
use App\Models\CartItem;
use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function show(Request $request, CartService $cartService): Response
    {
        $cart = $cartService->getOrCreate($request);

        return Inertia::render('Cart/Index', [
            'cart' => [
                'items' => $cart->items->map(fn (CartItem $item) => $this->transformItem($item)),
                'totals' => $cartService->totals($cart),
            ],
        ]);
    }

    public function store(AddToCartRequest $request, CartService $cartService)
    {
        $product = Product::query()->with('inventory')->findOrFail($request->integer('product_id'));

        if (($product->inventory?->quantity ?? 0) < $request->integer('quantity')) {
            return back()->with('error', 'Requested quantity exceeds available stock.');
        }

        $imagePath = null;
        if ($request->hasFile('customization_image')) {
            $imagePath = Storage::disk('public')->put('customizations', $request->file('customization_image'));
            $imagePath = 'storage/'.$imagePath;
        }

        $cartService->add(
            $request,
            $product,
            $request->integer('quantity'),
            $request->string('customization_note')->toString() ?: null,
            $imagePath
        );

        return redirect()->route('cart.index')->with('success', 'Item added to your cart.');
    }

    public function update(UpdateCartItemRequest $request, CartItem $cartItem, CartService $cartService)
    {
        $this->authorizeCartItem($request, $cartItem);

        if (($cartItem->product->inventory?->quantity ?? 0) < $request->integer('quantity')) {
            return back()->with('error', 'Requested quantity exceeds available stock.');
        }

        $cartService->updateQuantity($cartItem, $request->integer('quantity'));

        return back()->with('success', 'Cart updated.');
    }

    public function destroy(Request $request, CartItem $cartItem)
    {
        $this->authorizeCartItem($request, $cartItem);

        $cartItem->delete();

        return back()->with('success', 'Item removed from your cart.');
    }

    private function authorizeCartItem(Request $request, CartItem $cartItem): void
    {
        $cartItem->loadMissing('cart', 'product.inventory', 'product.brand', 'product.images');

        abort_unless(
            ($request->user() && $cartItem->cart->user_id === $request->user()->id)
            || (! $request->user() && $cartItem->cart->session_id === $request->session()->get('cart_session_id')),
            403
        );
    }

    private function transformItem(CartItem $item): array
    {
        $image = $item->product->primaryImage?->path ?? $item->product->images->first()?->path;

        return [
            'id' => $item->id,
            'product_id' => $item->product_id,
            'name' => $item->product->name,
            'brand' => $item->product->brand?->name,
            'compatibility' => $item->product->compatibility,
            'quantity' => $item->quantity,
            'unit_price' => (float) $item->unit_price,
            'line_total' => round($item->quantity * $item->unit_price, 2),
            'image' => $image ? asset($image) : null,
            'customization_note' => $item->customization_note,
            'customization_image_path' => $item->customization_image_path ? asset($item->customization_image_path) : null,
            'stock' => $item->product->inventory?->quantity ?? 0,
        ];
    }
}
