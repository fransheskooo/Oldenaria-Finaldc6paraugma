import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import FlashMessages from '../Components/FlashMessages';

export default function StoreLayout({ children }) {
    const { auth, cartCount } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to log out?')) {
            router.post('/logout');
        }
    };

    const navItems = [
        { label: 'Home', href: '/' },
        { label: 'Shop', href: '/shop' },
        { label: 'Customize', href: '/shop?category=custom-cases' },
        { label: 'Brands', href: '/shop' },
        { label: 'Contact', href: '/#contact' },
    ];

    return (
        <div className="case-shell">
            <header className="case-container pt-6">
                <div className="case-card flex items-center justify-between gap-4 px-5 py-4">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-blue-500/30" />
                        <span className="text-2xl font-bold text-slate-900">CaseCraft</span>
                    </Link>

                    <nav className="hidden items-center gap-7 lg:flex">
                        {navItems.map((item) => (
                            <Link key={item.label} href={item.href} className="text-sm font-semibold text-slate-600 transition hover:text-slate-900">
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 lg:flex">
                        <Link href={auth.user ? '/account/profile' : '/login'} className="case-button-secondary px-4 py-2 text-xs">
                            {auth.user ? 'User' : 'Login'}
                        </Link>
                        {auth.user ? (
                            <button className="case-button-secondary px-4 py-2 text-xs" onClick={handleLogout}>
                                Logout
                            </button>
                        ) : null}
                        <Link href="/shop" className="case-button-secondary px-4 py-2 text-xs">
                            Search
                        </Link>
                        {auth.user ? (
                            <Link href="/cart" className="case-button-secondary px-4 py-2 text-xs">
                                Cart ({cartCount})
                            </Link>
                        ) : null}
                        <Link href="/shop" className="case-button-primary px-4 py-2 text-xs">
                            Shop Now
                        </Link>
                    </div>

                    <button className="case-button-secondary lg:hidden" onClick={() => setMenuOpen((value) => !value)}>
                        Menu
                    </button>
                </div>

                {menuOpen ? (
                    <div className="case-card mt-3 p-4 lg:hidden">
                        <div className="flex flex-col gap-3">
                            {navItems.map((item) => (
                                <Link key={item.label} href={item.href} className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                                    {item.label}
                                </Link>
                            ))}
                            {auth.user ? (
                                <Link href="/cart" className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                                    Cart ({cartCount})
                                </Link>
                            ) : null}
                            {auth.user ? (
                                <button
                                    className="case-button-primary"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            ) : (
                                <Link href="/login" className="case-button-primary text-center">
                                    Login
                                </Link>
                            )}
                        </div>
                    </div>
                ) : null}
            </header>

            <FlashMessages />
            <main>{children}</main>

            <footer id="contact" className="case-container py-12">
                <div className="case-card flex flex-col gap-8 px-6 py-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h3 className="text-2xl font-semibold text-slate-900">CaseCraft</h3>
                        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                            Premium phone cases with modern protection, custom style, and a clean buying experience.
                        </p>
                    </div>
                    <div className="space-y-2 text-sm text-slate-500">
                        <p>support@casecraft.test</p>
                        <p>Metro Manila, Philippines</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
