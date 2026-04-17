import { Head, Link, useForm } from '@inertiajs/react';
import AuthLayout from '../../Layouts/AuthLayout';
import Button from '../../Components/Button';
import Input from '../../Components/Input';

export default function Login() {
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event) => {
        event.preventDefault();
        form.post('/login');
    };

    return (
        <AuthLayout title="Login" description="Simple and clean form design for email and password authentication.">
            <Head title="Login" />
            <form className="space-y-5" onSubmit={submit}>
                <Input label="Email Address" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} error={form.errors.email} />
                <Input label="Password" type="password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} error={form.errors.password} />
                <div className="flex items-center justify-between text-sm text-slate-500">
                    <label className="flex items-center gap-2">
                        <input type="checkbox" checked={form.data.remember} onChange={(event) => form.setData('remember', event.target.checked)} />
                        Remember me
                    </label>
                    <Link href="/forgot-password" className="font-semibold text-slate-500 hover:text-slate-900">
                        Forgot password?
                    </Link>
                </div>
                <Button type="submit" className="w-full" disabled={form.processing}>
                    Sign In
                </Button>
                <p className="text-center text-sm text-slate-500">
                    Need an account?{' '}
                    <Link href="/register" className="font-semibold text-blue-600">
                        Create one
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
