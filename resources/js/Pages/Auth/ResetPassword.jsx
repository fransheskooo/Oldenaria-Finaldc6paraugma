import { Head, Link, useForm } from '@inertiajs/react';
import AuthLayout from '../../Layouts/AuthLayout';
import Button from '../../Components/Button';
import Input from '../../Components/Input';

export default function ResetPassword({ email, token }) {
    const form = useForm({
        token,
        email: email || '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event) => {
        event.preventDefault();
        form.post('/reset-password');
    };

    return (
        <AuthLayout title="Reset Password" description="Choose a new password for your CaseCraft account.">
            <Head title="Reset Password" />
            <form className="space-y-5" onSubmit={submit}>
                <Input label="Email Address" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} error={form.errors.email} />
                <Input label="Password" type="password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} error={form.errors.password} />
                <Input label="Confirm Password" type="password" value={form.data.password_confirmation} onChange={(event) => form.setData('password_confirmation', event.target.value)} error={form.errors.password_confirmation} />
                <Button type="submit" className="w-full" disabled={form.processing}>
                    Save New Password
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
