import { Head } from '@inertiajs/react';
import EmptyState from '../../../Components/EmptyState';
import Pagination from '../../../Components/Pagination';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function CustomersIndex({ customers }) {
    return (
        <AdminLayout>
            <Head title="Customers" />
            <section className="case-container py-8">
                <div className="mb-6">
                    <h1 className="text-4xl font-semibold text-slate-900">Customers</h1>
                    <p className="mt-2 text-sm text-slate-400">A quick view of your CaseCraft customer base.</p>
                </div>

                {customers.data.length ? (
                    <>
                        <div className="case-card overflow-hidden">
                            <div className="grid grid-cols-[1.1fr_1.1fr_0.9fr_0.8fr_0.8fr] gap-4 border-b border-slate-100 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                                <span>Name</span><span>Email</span><span>Phone</span><span>Orders</span><span>Joined</span>
                            </div>
                            {customers.data.map((customer) => (
                                <div key={customer.id} className="grid grid-cols-[1.1fr_1.1fr_0.9fr_0.8fr_0.8fr] gap-4 border-b border-slate-100 px-6 py-5 last:border-b-0">
                                    <span className="font-semibold text-slate-900">{customer.name}</span>
                                    <span className="text-sm text-slate-500">{customer.email}</span>
                                    <span className="text-sm text-slate-500">{customer.phone || 'N/A'}</span>
                                    <span className="text-sm text-slate-500">{customer.orders_count}</span>
                                    <span className="text-sm text-slate-500">{customer.joined_at}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8">
                            <Pagination links={customers.meta.links} />
                        </div>
                    </>
                ) : (
                    <EmptyState title="No customers yet" description="Customer profiles will appear here after registration." />
                )}
            </section>
        </AdminLayout>
    );
}
