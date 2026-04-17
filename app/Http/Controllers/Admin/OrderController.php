<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateOrderStatusRequest;
use App\Models\Order;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        $orders = Order::query()->with(['user', 'items'])->latest()->paginate(10);

        return Inertia::render('Admin/Orders/Index', [
            'orders' => [
                'data' => $orders->getCollection()->map(fn (Order $order) => $this->transformOrder($order)),
                'meta' => [
                    'current_page' => $orders->currentPage(),
                    'last_page' => $orders->lastPage(),
                    'links' => $orders->linkCollection(),
                ],
            ],
        ]);
    }

    public function show(Order $order): Response
    {
        $order->load(['user', 'items', 'shippingAddress']);

        return Inertia::render('Admin/Orders/Show', [
            'order' => $this->transformOrder($order, true),
        ]);
    }

    public function updateStatus(UpdateOrderStatusRequest $request, Order $order)
    {
        $order->update($request->validated());

        return back()->with('success', 'Order status updated.');
    }

    private function transformOrder(Order $order, bool $detailed = false): array
    {
        $payload = [
            'id' => $order->id,
            'order_number' => $order->order_number,
            'customer' => $order->user?->name,
            'customer_email' => $order->user?->email,
            'status' => $order->status,
            'payment_method' => $order->payment_method,
            'total_amount' => (float) $order->total_amount,
            'items_count' => $order->items->sum('quantity'),
            'created_at' => $order->created_at->toDayDateTimeString(),
        ];

        if ($detailed) {
            $payload['items'] = $order->items->map(fn ($item) => [
                'id' => $item->id,
                'product_name' => $item->product_name,
                'brand_name' => $item->brand_name,
                'compatibility' => $item->compatibility,
                'quantity' => $item->quantity,
                'line_total' => (float) $item->line_total,
            ]);
            $payload['shipping_address'] = [
                'full_name' => $order->shippingAddress->full_name,
                'phone_number' => $order->shippingAddress->phone_number,
                'address_line' => $order->shippingAddress->address_line,
                'city' => $order->shippingAddress->city,
                'province' => $order->shippingAddress->province,
                'postal_code' => $order->shippingAddress->postal_code,
                'delivery_notes' => $order->shippingAddress->delivery_notes,
            ];
        }

        return $payload;
    }
}
