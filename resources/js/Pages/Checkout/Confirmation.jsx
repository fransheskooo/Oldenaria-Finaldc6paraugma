import { Head, Link } from '@inertiajs/react';
import Badge from '../../Components/Badge';
import StoreLayout from '../../Layouts/StoreLayout';
import { formatCurrency } from '../../lib/format';

export default function Confirmation({ order }) {
    return (
        <StoreLayout>
            <Head title="Order Confirmation" />
            <section className="case-container flex items-center justify-center py-12">
                <div className="case-card w-full max-w-3xl px-8 py-10 text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-4xl text-emerald-500">✓</div>
                    <h1 className="mt-6 text-5xl font-semibold text-slate-900">Thank You for Your Order</h1>
                    <p className="mx-auto mt-3 max-w-xl text-base text-slate-400">
                        Your phone case order has been successfully placed and is now waiting for processing.
                    </p>

                    <div className="case-card mx-auto mt-8 max-w-2xl p-6 text-left">
                        <div className="grid gap-4 text-lg text-slate-500">
                            <div className="flex justify-between"><span>Order Number</span><span className="font-semibold text-slate-900">{order.order_number}</span></div>
                            <div className="flex justify-between"><span>Status</span><Badge status={order.status}>{order.status}</Badge></div>
                            <div className="flex justify-between"><span>Items</span><span className="font-semibold text-slate-900">{order.items_count} Products</span></div>
                            <div className="flex justify-between"><span>Total Paid</span><span className="font-semibold text-slate-900">{formatCurrency(order.total_paid)}</span></div>
                        </div>
                    </div>

                    <Link href="/" className="case-button-secondary mt-8">
                        Back to Home
                    </Link>
                </div>
            </section>
        </StoreLayout>
    );
}
