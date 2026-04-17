import { Link, router, usePage } from '@inertiajs/react';
import FlashMessages from '../Components/FlashMessages';

export default function AdminLayout({ children }) {
    const { auth } = usePage().props;
    const handleLogout = () => {
        if (window.confirm('Are you sure you want to log out?')) {
            router.post('/logout');
        }
    };

    const items = [
        { label: 'Overview', href: '/admin' },
        { label: 'Products', href: '/admin/products' },
        { label: 'Orders', href: '/admin/orders' },
        { label: 'Customers', href: '/admin/customers' },
    ];

    return (
        <div className="case-shell">
            <header className="case-container pt-6">
                <div className="case-card flex flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-blue-500/30" />
                        <div>
                            <p className="text-2xl font-bold text-slate-900">CaseCraft Admin</p>
                            <p className="text-sm text-slate-500">{auth.user?.name}</p>
                        </div>
                    </div>
                    <nav className="flex flex-wrap items-center gap-6">
                        {items.map((item) => (
                            <Link key={item.label} href={item.href} className="text-sm font-semibold text-slate-600 transition hover:text-slate-900">
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="flex items-center gap-3">
                        <Link href="/admin" className="case-button-secondary px-4 py-2 text-xs">
                            Admin Panel
                        </Link>
                        <button className="case-button-primary px-4 py-2 text-xs" onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                </div>
            </header>
            <FlashMessages />
            <main>{children}</main>
        </div>
    );
}
