import { Head, useForm } from '@inertiajs/react';
import AuthLayout from '../../../Layouts/AuthLayout';
import Button from '../../../Components/Button';
import Input from '../../../Components/Input';

export default function AdminLogin() {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event) => {
        event.preventDefault();
        form.post('/admin/login');
    };

    return (
        <AuthLayout title="Admin Login" description="Simple and clean form design for email and password authentication." admin>
            <Head title="Admin Login" />
            <form className="space-y-5" onSubmit={submit}>
                <Input label="Email Address" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} error={form.errors.email} />
                <Input label="Password" type="password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} error={form.errors.password} />
                <div className="flex items-center justify-between text-sm text-slate-500">
                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={form.data.remember} onChange={(event) => form.setData('remember', event.target.checked)} />
                        Remember me
                    </label>
                    <a href="/forgot-password" className="font-semibold text-slate-500 hover:text-slate-900">
                        Forgot password?
                    </a>
                </div>
                <Button type="submit" className="w-full" disabled={form.processing}>
                    Sign In
                </Button>
            </form>
        </AuthLayout>
    );
}
