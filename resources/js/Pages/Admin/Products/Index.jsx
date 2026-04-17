import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import ConfirmDialog from '../../../Components/ConfirmDialog';
import EmptyState from '../../../Components/EmptyState';
import Pagination from '../../../Components/Pagination';
import AdminLayout from '../../../Layouts/AdminLayout';
import { formatCurrency } from '../../../lib/format';

export default function ProductIndex({ products }) {
    const [deleting, setDeleting] = useState(null);

    return (
        <AdminLayout>
            <Head title="Manage Products" />
            <section className="case-container py-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-semibold text-slate-900">Product Management</h1>
                        <p className="mt-2 text-sm text-slate-400">Create, update, delete, and stock your product catalog.</p>
                    </div>
                    <Link href="/admin/products/create" className="case-button-primary">
                        Add Product
                    </Link>
                </div>

                {products.data.length ? (
                    <>
                        <div className="case-card overflow-hidden">
                            <div className="grid grid-cols-[1.2fr_1fr_0.8fr_0.8fr_0.8fr_1fr] gap-4 border-b border-slate-100 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                                <span>Product</span><span>Brand</span><span>Category</span><span>Stock</span><span>Price</span><span>Actions</span>
                            </div>
                            {products.data.map((product) => (
                                <div key={product.id} className="grid grid-cols-[1.2fr_1fr_0.8fr_0.8fr_0.8fr_1fr] items-center gap-4 border-b border-slate-100 px-6 py-5 last:border-b-0">
                                    <span className="font-semibold text-slate-900">{product.name}</span>
                                    <span className="text-sm text-slate-500">{product.brand}</span>
                                    <span className="text-sm text-slate-500">{product.category}</span>
                                    <span className="text-sm text-slate-500">{product.quantity}</span>
                                    <span className="text-sm font-semibold text-slate-900">{formatCurrency(product.price)}</span>
                                    <div className="flex gap-3">
                                        <Link href={`/admin/products/${product.id}/edit`} className="case-button-secondary px-4 py-2 text-xs">Edit</Link>
                                        <button className="rounded-full bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-500" onClick={() => setDeleting(product)}>
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8">
                            <Pagination links={products.meta.links} />
                        </div>
                    </>
                ) : (
                    <EmptyState title="No products yet" description="Create your first CaseCraft product to start managing inventory." actionLabel="Add Product" actionHref="/admin/products/create" />
                )}
            </section>

            <ConfirmDialog
                open={Boolean(deleting)}
                title="Delete product?"
                description="This will permanently remove the product and its images from the catalog."
                confirmLabel="Delete"
                onCancel={() => setDeleting(null)}
                onConfirm={() => {
                    router.delete(`/admin/products/${deleting.id}`);
                    setDeleting(null);
                }}
            />
        </AdminLayout>
    );
}
