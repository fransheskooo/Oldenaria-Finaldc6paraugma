<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    public function index(): Response
    {
        $customers = User::query()
            ->where('role', 'customer')
            ->withCount('orders')
            ->latest()
            ->paginate(10);

        return Inertia::render('Admin/Customers/Index', [
            'customers' => [
                'data' => $customers->getCollection()->map(fn (User $customer) => [
                    'id' => $customer->id,
                    'name' => $customer->name,
                    'email' => $customer->email,
                    'phone' => $customer->phone,
                    'orders_count' => $customer->orders_count,
                    'joined_at' => $customer->created_at->toDateString(),
                ]),
                'meta' => [
                    'current_page' => $customers->currentPage(),
                    'last_page' => $customers->lastPage(),
                    'links' => $customers->linkCollection(),
                ],
            ],
        ]);
    }
}
