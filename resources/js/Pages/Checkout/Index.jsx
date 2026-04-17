import { Head, useForm } from '@inertiajs/react';
import Button from '../../Components/Button';
import Input from '../../Components/Input';
import Textarea from '../../Components/Textarea';
import StoreLayout from '../../Layouts/StoreLayout';
import { formatCurrency } from '../../lib/format';

export default function CheckoutIndex({ checkout }) {
    const form = useForm({
        full_name: checkout.customer.name || '',
        phone_number: checkout.customer.phone || '',
        address_line: '',
        city: '',
        province: '',
        postal_code: '',
        delivery_notes: '',
        payment_method: 'cash_on_delivery',
    });

    const submit = (event) => {
        event.preventDefault();
        form.post('/checkout');
    };

    return (
        <StoreLayout>
            <Head title="Checkout" />
            <section className="case-container py-8">
                <div className="grid gap-6 xl:grid-cols-[1.3fr_0.8fr]">
                    <form className="case-card p-6" onSubmit={submit}>
                        <div className="mb-6 flex items-center justify-between">
                            <h1 className="text-4xl font-semibold text-slate-900">Shipping Information</h1>
                            <p className="text-sm font-medium text-slate-400">Only accessible when logged in</p>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            <Input label="Full Name" value={form.data.full_name} onChange={(event) => form.setData('full_name', event.target.value)} error={form.errors.full_name} />
                            <Input label="Phone Number" value={form.data.phone_number} onChange={(event) => form.setData('phone_number', event.target.value)} error={form.errors.phone_number} />
                            <Input label="Address Line" value={form.data.address_line} onChange={(event) => form.setData('address_line', event.target.value)} error={form.errors.address_line} />
                            <Input label="City" value={form.data.city} onChange={(event) => form.setData('city', event.target.value)} error={form.errors.city} />
                            <Input label="Province" value={form.data.province} onChange={(event) => form.setData('province', event.target.value)} error={form.errors.province} />
                            <Input label="Postal Code" value={form.data.postal_code} onChange={(event) => form.setData('postal_code', event.target.value)} error={form.errors.postal_code} />
                        </div>
                        <div className="mt-4">
                            <Textarea label="Delivery Notes" value={form.data.delivery_notes} onChange={(event) => form.setData('delivery_notes', event.target.value)} error={form.errors.delivery_notes} />
                        </div>
                        <div className="mt-8">
                            <h2 className="text-3xl font-semibold text-slate-900">Payment Method</h2>
                            <div className="mt-4 flex flex-wrap gap-3">
                                {[
                                    ['cash_on_delivery', 'Cash on Delivery'],
                                    ['bank_transfer', 'Bank Transfer'],
                                ].map(([value, label]) => (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                                            form.data.payment_method === value
                                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                                                : 'border border-slate-200 bg-white text-slate-700'
                                        }`}
                                        onClick={() => form.setData('payment_method', value)}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                            {form.errors.payment_method ? <p className="mt-2 text-sm text-rose-500">{form.errors.payment_method}</p> : null}
                        </div>
                    </form>

                    <div className="case-card h-fit p-6">
                        <h2 className="text-4xl font-semibold text-slate-900">Order Summary</h2>
                        <div className="mt-6 space-y-4">
                            {checkout.items.map((item) => (
                                <div key={item.id} className="flex items-center justify-between gap-4 text-lg">
                                    <span className="text-slate-500">{item.name}{item.quantity > 1 ? ` x${item.quantity}` : ''}</span>
                                    <span className="font-semibold text-slate-900">{formatCurrency(item.line_total)}</span>
                                </div>
                            ))}
                            <div className="flex items-center justify-between gap-4 text-lg">
                                <span className="text-slate-500">Shipping Fee</span>
                                <span className="font-semibold text-slate-900">{formatCurrency(checkout.totals.shipping)}</span>
                            </div>
                            {checkout.totals.discount > 0 ? (
                                <div className="flex items-center justify-between gap-4 text-lg">
                                    <span className="text-slate-500">Discount</span>
                                    <span className="font-semibold text-slate-900">- {formatCurrency(checkout.totals.discount)}</span>
                                </div>
                            ) : null}
                            <div className="border-t border-slate-100 pt-5 text-2xl font-semibold text-slate-900">
                                <div className="flex items-center justify-between gap-4">
                                    <span>Total</span>
                                    <span>{formatCurrency(checkout.totals.total)}</span>
                                </div>
                            </div>
                        </div>
                        <Button type="submit" className="mt-6 w-full" onClick={submit} disabled={form.processing}>
                            Place Order
                        </Button>
                    </div>
                </div>
            </section>
        </StoreLayout>
    );
}
