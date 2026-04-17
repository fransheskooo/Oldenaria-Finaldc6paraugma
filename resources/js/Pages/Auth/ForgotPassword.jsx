import { Head, Link, useForm } from '@inertiajs/react';
import AuthLayout from '../../Layouts/AuthLayout';
import Button from '../../Components/Button';
import Input from '../../Components/Input';

export default function ForgotPassword() {
    const form = useForm({ email: '' });

    const submit = (event) => {
        event.preventDefault();
        form.post('/forgot-password');
    };

    return (
        <AuthLayout title="Forgot Password" description="Enter your email and we’ll send a secure password reset link.">
            <Head title="Forgot Password" />
            <form className="space-y-5" onSubmit={submit}>
                <Input label="Email Address" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} error={form.errors.email} />
                <Button type="submit" className="w-full" disabled={form.processing}>
                    Email Reset Link
                </Button>
                <p className="text-center text-sm text-slate-500">
                    <Link href="/login" className="font-semibold text-blue-600">
                        Back to login
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}
