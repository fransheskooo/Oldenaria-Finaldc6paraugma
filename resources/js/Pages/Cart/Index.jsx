import { Head, Link, router, usePage } from '@inertiajs/react';
import Badge from '../../Components/Badge';
import Button from '../../Components/Button';
import EmptyState from '../../Components/EmptyState';
import QuantitySelector from '../../Components/QuantitySelector';
import StoreLayout from '../../Layouts/StoreLayout';
import { formatCurrency } from '../../lib/format';

export default function CartIndex({ cart }) {
    const { auth } = usePage().props;

    const updateQuantity = (item, quantity) => {
        router.patch(`/cart/items/${item.id}`, { quantity });
    };

    const removeItem = (item) => {
        if (window.confirm(`Remove ${item.name} from your cart?`)) {
            router.delete(`/cart/items/${item.id}`);
        }
    };

    return (
        <StoreLayout>
            <Head title="Cart" />
            <section className="case-container py-8">
                {cart.items.length ? (
                    <div className="grid gap-6 xl:grid-cols-[1.35fr_0.8fr]">
                        <div className="case-card p-6">
                            <div className="mb-6 flex items-center justify-between">
                                <h1 className="text-4xl font-semibold text-slate-900">Your Cart</h1>
                                <p className="text-sm font-medium text-slate-400">{cart.items.length} items selected</p>
                            </div>
                            <div className="space-y-6">
                                {cart.items.map((item) => (
                                    <div key={item.id} className="flex flex-col gap-4 border-b border-slate-100 pb-6 last:border-b-0 last:pb-0 md:flex-row md:items-start md:justify-between">
                                        <div className="flex gap-4">
                                            <img src={item.image} alt={item.name} className="h-24 w-24 rounded-[22px] object-contain" />
                                            <div>
                                                <h3 className="text-2xl font-semibold text-slate-900">{item.name}</h3>
                                                <p className="mt-1 text-sm text-slate-400">{item.compatibility} • {item.brand}</p>
                                                {item.customization_note ? (
                                                    <p className="mt-3 max-w-xl text-sm text-slate-500">Custom note: {item.customization_note}</p>
                                                ) : null}
                                                <div className="mt-4">
                                                    <QuantitySelector value={item.quantity} max={Math.max(1, item.stock)} onChange={(value) => updateQuantity(item, value)} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-3 text-right">
                                            <p className="text-3xl font-bold text-slate-900">{formatCurrency(item.line_total)}</p>
                                            <button className="text-sm font-semibold text-rose-400" onClick={() => removeItem(item)}>
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="case-card h-fit p-6">
                            <h2 className="text-4xl font-semibold text-slate-900">Order Summary</h2>
                            <div className="mt-6 space-y-4 text-lg text-slate-500">
                                <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold text-slate-900">{formatCurrency(cart.totals.subtotal)}</span></div>
                                <div className="flex justify-between"><span>Shipping</span><span className="font-semibold text-slate-900">{formatCurrency(cart.totals.shipping)}</span></div>
                                <div className="flex justify-between"><span>Discount</span><span className="font-semibold text-slate-900">- {formatCurrency(cart.totals.discount)}</span></div>
                                <div className="border-t border-slate-100 pt-4 text-2xl font-semibold text-slate-900">
                                    <div className="flex justify-between"><span>Total</span><span>{formatCurrency(cart.totals.total)}</span></div>
                                </div>
                            </div>
                            <Link href={auth.user ? '/checkout' : '/login'} className="case-button-primary mt-6 flex w-full">
                                Proceed to Checkout
                            </Link>
                            <p className="mt-4 text-sm text-slate-400">
                                {auth.user ? 'Ready for secure checkout.' : 'If not logged in, redirect to login before continuing.'}
                            </p>
                            <Link href="/shop" className="case-button-secondary mt-4 flex w-full">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                ) : (
                    <EmptyState
                        title="Your cart is empty"
                        description="Browse the latest CaseCraft designs and add a few favorites before heading to checkout."
                        actionLabel="Start Shopping"
                        actionHref="/shop"
                        icon="🛒"
                    />
                )}
            </section>
        </StoreLayout>
    );
}
