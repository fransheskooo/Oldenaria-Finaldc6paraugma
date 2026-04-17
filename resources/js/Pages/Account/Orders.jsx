import { Head, Link } from '@inertiajs/react';
import Badge from '../../Components/Badge';
import EmptyState from '../../Components/EmptyState';
import Pagination from '../../Components/Pagination';
import StoreLayout from '../../Layouts/StoreLayout';
import { formatCurrency } from '../../lib/format';

export default function Orders({ orders }) {
    return (
        <StoreLayout>
            <Head title="Order History" />
            <section className="case-container py-8">
                <div className="mb-6">
                    <h1 className="text-4xl font-semibold text-slate-900">Order History</h1>
                    <p className="mt-2 text-sm text-slate-400">Track your current and past CaseCraft orders.</p>
                </div>

                {orders.data.length ? (
                    <>
                        <div className="case-card overflow-hidden">
                            <div className="grid grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr_0.9fr] gap-4 border-b border-slate-100 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                                <span>Order</span>
                                <span>Status</span>
                                <span>Items</span>
                                <span>Total</span>
                                <span />
                            </div>
                            {orders.data.map((order) => (
                                <div key={order.id} className="grid grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr_0.9fr] items-center gap-4 border-b border-slate-100 px-6 py-5 last:border-b-0">
                                    <div>
                                        <p className="text-lg font-semibold text-slate-900">{order.order_number}</p>
                                        <p className="text-sm text-slate-400">{order.created_at}</p>
                                    </div>
                                    <Badge status={order.status}>{order.status}</Badge>
                                    <span className="text-sm font-semibold text-slate-600">{order.items_count}</span>
                                    <span className="text-sm font-semibold text-slate-900">{formatCurrency(order.total_amount)}</span>
                                    <Link href={`/account/orders/${order.id}`} className="case-button-secondary px-4 py-2 text-xs">
                                        View
                                    </Link>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8">
                            <Pagination links={orders.meta.links} />
                        </div>
                    </>
                ) : (
                    <EmptyState
                        title="No orders yet"
                        description="Once you complete your first purchase, your order history will appear here."
                        actionLabel="Shop Cases"
                        actionHref="/shop"
                    />
                )}
            </section>
        </StoreLayout>
    );
}
