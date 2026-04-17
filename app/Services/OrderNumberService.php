<?php

namespace App\Services;

use App\Models\Order;
use Carbon\Carbon;

class OrderNumberService
{
    public function generate(): string
    {
        $date = Carbon::now()->format('Ymd');
        $latestForDay = Order::query()
            ->whereDate('created_at', Carbon::today())
            ->count() + 1;

        return sprintf('PCS-%s-%05d', $date, $latestForDay);
    }
}
