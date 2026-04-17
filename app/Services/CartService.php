<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;

class CartService
{
    public function getOrCreate(Request $request): Cart
    {
        if (! $request->session()->has('cart_session_id')) {
            $request->session()->put('cart_session_id', $request->session()->getId());
        }

        if ($request->user()) {
            $userCart = Cart::firstOrCreate([
                'user_id' => $request->user()->id,
            ]);

            $guestCart = Cart::query()
                ->whereNull('user_id')
                ->where('session_id', $request->session()->get('cart_session_id'))
                ->with('items')
                ->first();

            if ($guestCart && $guestCart->id !== $userCart->id) {
                foreach ($guestCart->items as $guestItem) {
                    $existing = $userCart->items()
                        ->where('product_id', $guestItem->product_id)
                        ->where('customization_note', $guestItem->customization_note)
                        ->first();

                    if ($existing) {
                        $existing->increment('quantity', $guestItem->quantity);
                    } else {
                        $userCart->items()->create($guestItem->only([
                            'product_id',
                            'quantity',
                            'unit_price',
                            'customization_note',
                            'customization_image_path',
                        ]));
                    }
                }

                $guestCart->items()->delete();
                $guestCart->delete();
            }

            return $userCart->load('items.product.images', 'items.product.brand', 'items.product.inventory');
        }

        return Cart::firstOrCreate([
            'session_id' => $request->session()->get('cart_session_id'),
            'user_id' => null,
        ])->load('items.product.images', 'items.product.brand', 'items.product.inventory');
    }

    public function count(Request $request): int
    {
        return $this->getOrCreate($request)->items->sum('quantity');
    }

    public function add(
        Request $request,
        Product $product,
        int $quantity,
        ?string $customizationNote = null,
        ?string $customizationImagePath = null
    ): void {
        $cart = $this->getOrCreate($request);

        $item = $cart->items()
            ->where('product_id', $product->id)
            ->where('customization_note', $customizationNote)
            ->first();

        if ($item) {
            $item->update([
                'quantity' => $item->quantity + $quantity,
                'unit_price' => $product->price,
            ]);

            return;
        }

        $cart->items()->create([
            'product_id' => $product->id,
            'quantity' => $quantity,
            'unit_price' => $product->price,
            'customization_note' => $customizationNote,
            'customization_image_path' => $customizationImagePath,
        ]);
    }

    public function updateQuantity(CartItem $item, int $quantity): void
    {
        if ($quantity <= 0) {
            $item->delete();

            return;
        }

        $item->update(['quantity' => $quantity]);
    }

    public function totals(Cart $cart): array
    {
        $subtotal = $cart->items->sum(fn (CartItem $item) => $item->quantity * $item->unit_price);
        $shipping = $subtotal > 0 ? 120 : 0;
        $discount = $subtotal >= 2000 ? 150 : 0;

        return [
            'subtotal' => round($subtotal, 2),
            'shipping' => round($shipping, 2),
            'discount' => round($discount, 2),
            'total' => round($subtotal + $shipping - $discount, 2),
        ];
    }
}
