import { Head, Link, router } from '@inertiajs/react';
import Badge from '../../Components/Badge';
import Button from '../../Components/Button';
import Card from '../../Components/Card';
import AdminLayout from '../../Layouts/AdminLayout';
import { formatCurrency } from '../../lib/format';

export default function Dashboard({ stats, products, orders, selectedOrder }) {
    const updateStatus = (status) => {
        if (!selectedOrder) return;
        router.patch(`/admin/orders/${selectedOrder.id}/status`, { status });
    };

    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />
            <section className="case-container py-8">
                <div className="mb-6 flex items-start justify-between gap-4">
                    <h1 className="text-4xl font-semibold text-slate-900">Dashboard Overview</h1>
                    <p className="text-sm text-slate-400">Total Sales, Orders, Customers, Low Stock Alerts</p>
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    <Card className="p-6"><p className="text-sm text-slate-400">Total Sales</p><p className="mt-3 text-5xl font-semibold text-slate-900">{formatCurrency(stats.total_sales)}</p></Card>
                    <Card className="p-6"><p className="text-sm text-slate-400">Total Orders</p><p className="mt-3 text-5xl font-semibold text-slate-900">{stats.total_orders}</p></Card>
                    <Card className="p-6"><p className="text-sm text-slate-400">Total Customers</p><p className="mt-3 text-5xl font-semibold text-slate-900">{stats.total_customers}</p></Card>
                    <Card className="p-6"><p className="text-sm text-slate-400">Low Stock Alerts</p><p className="mt-3 text-5xl font-semibold text-orange-500">{stats.low_stock_alerts}</p></Card>
                </div>

                <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.95fr]">
                    <Card className="p-6">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-3xl font-semibold text-slate-900">Admin Product Management</h2>
                            <div className="flex gap-3">
                                <Link href="/admin/products" className="case-button-secondary px-4 py-2 text-xs">Upload Image</Link>
                                <Link href="/admin/products/create" className="case-button-primary px-4 py-2 text-xs">Add Product</Link>
                            </div>
                        </div>
                        <div className="grid grid-cols-[1.3fr_1fr_0.7fr_0.9fr_0.9fr] gap-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                            <span>Product</span><span>Brand</span><span>Stock</span><span>Availability</span><span>Action</span>
                        </div>
                        <div className="mt-4 space-y-4">
                            {products.map((product) => (
                                <div key={product.id} className="grid grid-cols-[1.3fr_1fr_0.7fr_0.9fr_0.9fr] items-center gap-4 rounded-2xl border border-slate-100 px-4 py-4">
                                    <span className="font-semibold text-slate-900">{product.name}</span>
                                    <span className="text-sm text-slate-400">{product.brand}</span>
                                    <span className="text-sm text-slate-600">{product.stock}</span>
                                    <Badge status={product.availability}>{product.availability.replace('_', ' ')}</Badge>
                                    <Link href={`/admin/products/${product.id}/edit`} className="text-sm font-semibold text-blue-600">Edit</Link>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <div className="space-y-6">
                        <Card className="p-6">
                            <h2 className="mb-5 text-3xl font-semibold text-slate-900">Admin Order Management</h2>
                            <div className="grid grid-cols-[1fr_1fr_0.9fr] gap-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                                <span>Order Id</span><span>Customer</span><span>Status</span>
                            </div>
                            <div className="mt-4 space-y-4">
                                {orders.map((order) => (
                                    <Link key={order.id} href={`/admin/orders/${order.id}`} className="grid grid-cols-[1fr_1fr_0.9fr] items-center gap-4 rounded-2xl border border-slate-100 px-4 py-4">
                                        <span className="text-sm font-semibold text-slate-500">{order.order_number}</span>
                                        <span className="text-sm text-slate-400">{order.customer}</span>
                                        <Badge status={order.status}>{order.status}</Badge>
                                    </Link>
                                ))}
                            </div>
                        </Card>

                        {selectedOrder ? (
                            <Card className="p-6">
                                <h3 className="text-2xl font-semibold text-slate-900">Selected Order Details</h3>
                                <div className="mt-5 space-y-4 text-sm text-slate-500">
                                    <div className="flex justify-between"><span>Customer</span><span className="font-semibold text-slate-900">{selectedOrder.customer}</span></div>
                                    <div className="flex justify-between"><span>Items</span><span className="font-semibold text-slate-900">{selectedOrder.items_count} Phone Cases</span></div>
                                    <div className="flex justify-between"><span>Total</span><span className="font-semibold text-slate-900">{formatCurrency(selectedOrder.total_amount)}</span></div>
                                </div>
                                <div className="mt-6 flex flex-wrap gap-3">
                                    {['pending', 'paid', 'shipped', 'completed'].map((status) => (
                                        <Button key={status} variant={selectedOrder.status === status ? 'primary' : 'secondary'} className="px-4 py-2 text-xs capitalize" onClick={() => updateStatus(status)}>
                                            {status}
                                        </Button>
                                    ))}
                                </div>
                            </Card>
                        ) : null}
                    </div>
                </div>
            </section>
        </AdminLayout>
    );
}
