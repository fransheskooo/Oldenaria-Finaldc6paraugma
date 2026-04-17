import { Link } from '@inertiajs/react';

export default function AuthLayout({ title, description, children, admin = false }) {
    return (
        <div className="case-shell flex min-h-screen items-center justify-center p-4 lg:p-8">
            <div className="grid w-full max-w-7xl overflow-hidden rounded-[36px] bg-white shadow-[0_30px_80px_rgba(15,23,42,0.12)] lg:grid-cols-[1.05fr_1fr]">
                <div className="flex min-h-[400px] flex-col justify-between bg-gradient-to-br from-[#0d1f49] to-[#1a2f63] p-8 text-white lg:p-10">
                    <div>
                        <Link href="/" className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600" />
                            <span className="text-2xl font-bold">CaseCraft</span>
                        </Link>
                        <h1 className="mt-12 max-w-md text-5xl font-semibold leading-tight">Welcome Back to Better Protection</h1>
                        <p className="mt-6 max-w-md text-base leading-8 text-blue-100/80">
                            Sign in to manage your cart, save your favorite phone cases, and enjoy a faster checkout experience.
                        </p>
                    </div>

                    <div className="rounded-[28px] border border-white/10 bg-white/8 p-6 backdrop-blur">
                        <h3 className="text-2xl font-semibold">Create your custom case</h3>
                        <p className="mt-3 max-w-md text-sm leading-7 text-blue-100/80">
                            Upload artwork, initials, or a favorite photo and preview it before checkout.
                        </p>
                    </div>
                </div>

                <div className="flex items-start justify-center bg-white p-8 lg:p-14">
                    <div className="w-full max-w-lg">
                        <div className="mb-10">
                            <h2 className="text-5xl font-semibold text-slate-900">{admin ? 'Admin Login' : title}</h2>
                            {description ? <p className="mt-4 text-base text-slate-400">{description}</p> : null}
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
