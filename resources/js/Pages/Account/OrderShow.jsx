import { Head } from '@inertiajs/react';
import Badge from '../../Components/Badge';
import Card from '../../Components/Card';
import StoreLayout from '../../Layouts/StoreLayout';
import { formatCurrency } from '../../lib/format';

export default function OrderShow({ order }) {
    return (
        <StoreLayout>
            <Head title={order.order_number} />
            <section className="case-container py-8">
                <div className="grid gap-6 xl:grid-cols-[1.2fr_0.85fr]">
                    <div className="case-card p-6">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h1 className="text-4xl font-semibold text-slate-900">{order.order_number}</h1>
                                <p className="mt-2 text-sm text-slate-400">{order.created_at}</p>
                            </div>
                            <Badge status={order.status}>{order.status}</Badge>
                        </div>
                        <div className="space-y-4">
                            {order.items.map((item) => (
                                <Card key={item.id} className="p-5">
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
                                </Card>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <Card className="p-6">
                            <h2 className="text-2xl font-semibold text-slate-900">Order Totals</h2>
                            <div className="mt-5 space-y-3 text-sm text-slate-500">
                                <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold text-slate-900">{formatCurrency(order.subtotal)}</span></div>
                                <div className="flex justify-between"><span>Shipping</span><span className="font-semibold text-slate-900">{formatCurrency(order.shipping_amount)}</span></div>
                                <div className="flex justify-between"><span>Discount</span><span className="font-semibold text-slate-900">- {formatCurrency(order.discount_amount)}</span></div>
                                <div className="flex justify-between border-t border-slate-100 pt-4 text-lg"><span>Total</span><span className="font-semibold text-slate-900">{formatCurrency(order.total_amount)}</span></div>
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
                    </div>
                </div>
            </section>
        </StoreLayout>
    );
}
