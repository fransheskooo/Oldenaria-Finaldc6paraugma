<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $recentProducts = Product::query()
            ->with(['brand', 'inventory'])
            ->latest()
            ->take(5)
            ->get();

        $recentOrders = Order::query()
            ->with(['user', 'items'])
            ->latest()
            ->take(5)
            ->get();

        $selectedOrder = $recentOrders->first();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'total_sales' => (float) Order::query()->sum('total_amount'),
                'total_orders' => Order::query()->count(),
                'total_customers' => User::query()->where('role', 'customer')->count(),
                'low_stock_alerts' => Product::query()->whereHas('inventory', fn ($query) => $query->whereColumn('quantity', '<=', 'low_stock_threshold'))->count(),
            ],
            'products' => $recentProducts->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'brand' => $product->brand?->name,
                'stock' => $product->inventory?->quantity ?? 0,
                'availability' => ($product->inventory?->quantity ?? 0) === 0 ? 'hidden' : (($product->inventory?->quantity ?? 0) <= ($product->inventory?->low_stock_threshold ?? 0) ? 'low_stock' : 'active'),
            ]),
            'orders' => $recentOrders->map(fn (Order $order) => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'customer' => $order->user?->name,
                'status' => $order->status,
                'total_amount' => (float) $order->total_amount,
                'items_count' => $order->items->sum('quantity'),
            ]),
            'selectedOrder' => $selectedOrder ? [
                'id' => $selectedOrder->id,
                'order_number' => $selectedOrder->order_number,
                'customer' => $selectedOrder->user?->name,
                'status' => $selectedOrder->status,
                'total_amount' => (float) $selectedOrder->total_amount,
                'items_count' => $selectedOrder->items->sum('quantity'),
            ] : null,
        ]);
    }
}
