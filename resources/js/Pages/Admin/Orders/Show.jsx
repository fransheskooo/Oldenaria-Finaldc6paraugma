import { Head, router } from '@inertiajs/react';
import Badge from '../../../Components/Badge';
import Button from '../../../Components/Button';
import Card from '../../../Components/Card';
import AdminLayout from '../../../Layouts/AdminLayout';
import { formatCurrency } from '../../../lib/format';

export default function OrderShow({ order }) {
    const updateStatus = (status) => router.patch(`/admin/orders/${order.id}/status`, { status });

    return (
        <AdminLayout>
            <Head title={order.order_number} />
            <section className="case-container py-8">
                <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
                    <Card className="p-6">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-semibold text-slate-900">{order.order_number}</h1>
                                <p className="mt-2 text-sm text-slate-400">{order.customer} • {order.customer_email}</p>
                            </div>
                            <Badge status={order.status}>{order.status}</Badge>
                        </div>
                        <div className="space-y-4">
                            {order.items.map((item) => (
                                <div key={item.id} className="rounded-[24px] border border-slate-100 px-5 py-5">
                                    <div className="flex items-center justify-between gap-4">
                                        <div>
                                            <h3 className="text-2xl font-semibold text-slate-900">{item.product_name}</h3>
                                            <p className="mt-1 text-sm text-slate-400">{item.brand_name} • {item.compatibility}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm text-slate-400">Qty {item.quantity}</p>
                                            <p className="text-xl font-semibold text-slate-900">{formatCurrency(item.line_total)}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <div className="space-y-6">
                        <Card className="p-6">
                            <h2 className="text-2xl font-semibold text-slate-900">Update Status</h2>
                            <div className="mt-5 flex flex-wrap gap-3">
                                {['pending', 'paid', 'shipped', 'completed'].map((status) => (
                                    <Button key={status} variant={order.status === status ? 'primary' : 'secondary'} className="px-4 py-2 text-xs capitalize" onClick={() => updateStatus(status)}>
                                        {status}
                                    </Button>
                                ))}
                            </div>
                        </Card>
                        <Card className="p-6">
                            <h2 className="text-2xl font-semibold text-slate-900">Shipping Address</h2>
                            <div className="mt-5 space-y-2 text-sm leading-7 text-slate-500">
                                <p>{order.shipping_address.full_name}</p>
                                <p>{order.shipping_address.phone_number}</p>
                                <p>{order.shipping_address.address_line}</p>
                                <p>{order.shipping_address.city}, {order.shipping_address.province} {order.shipping_address.postal_code}</p>
                                {order.shipping_address.delivery_notes ? <p>Notes: {order.shipping_address.delivery_notes}</p> : null}
                            </div>
                        </Card>
                        <Card className="p-6">
                            <h2 className="text-2xl font-semibold text-slate-900">Summary</h2>
                            <div className="mt-5 space-y-3 text-sm text-slate-500">
                                <div className="flex justify-between"><span>Payment</span><span className="font-semibold text-slate-900">{order.payment_method.replaceAll('_', ' ')}</span></div>
                                <div className="flex justify-between"><span>Items</span><span className="font-semibold text-slate-900">{order.items_count}</span></div>
                                <div className="flex justify-between"><span>Total</span><span className="font-semibold text-slate-900">{formatCurrency(order.total_amount)}</span></div>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>
        </AdminLayout>
    );
}
