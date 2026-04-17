import { Head, Link, useForm } from '@inertiajs/react';
import Button from '../../Components/Button';
import Input from '../../Components/Input';
import StoreLayout from '../../Layouts/StoreLayout';

export default function Profile({ profile }) {
    const form = useForm(profile);

    const submit = (event) => {
        event.preventDefault();
        form.patch('/account/profile');
    };

    return (
        <StoreLayout>
            <Head title="My Account" />
            <section className="case-container py-8">
                <div className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
                    <div className="case-card p-6">
                        <h1 className="text-4xl font-semibold text-slate-900">My Account</h1>
                        <div className="mt-6 flex flex-col gap-3">
                            <Link href="/account/profile" className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900">Profile</Link>
                            <Link href="/account/orders" className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50">Order History</Link>
                        </div>
                    </div>
                    <form className="case-card p-6" onSubmit={submit}>
                        <h2 className="text-3xl font-semibold text-slate-900">Profile Details</h2>
                        <div className="mt-6 grid gap-4 md:grid-cols-2">
                            <Input label="Full Name" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} error={form.errors.name} />
                            <Input label="Phone Number" value={form.data.phone || ''} onChange={(event) => form.setData('phone', event.target.value)} error={form.errors.phone} />
                            <div className="md:col-span-2">
                                <Input label="Email Address" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} error={form.errors.email} />
                            </div>
                        </div>
                        <Button type="submit" className="mt-6" disabled={form.processing}>
                            Save Changes
                        </Button>
                    </form>
                </div>
            </section>
        </StoreLayout>
    );
}
