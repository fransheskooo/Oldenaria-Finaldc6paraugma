import { Head, useForm, usePage } from '@inertiajs/react';
import Button from '../../Components/Button';
import Input from '../../Components/Input';
import QuantitySelector from '../../Components/QuantitySelector';
import Textarea from '../../Components/Textarea';
import StoreLayout from '../../Layouts/StoreLayout';

export default function Customize({ product }) {
    const { auth } = usePage().props;
    const form = useForm({
        product_id: product.id,
        quantity: 1,
        customization_note: '',
        customization_image: null,
    });

    const submit = (event) => {
        event.preventDefault();
        if (!auth.user) {
            window.location.href = '/login';
            return;
        }
        form.post('/cart', {
            forceFormData: true,
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <StoreLayout>
            <Head title={`Customize ${product.name}`} />
            <section className="case-container py-8">
                <div className="grid gap-6 xl:grid-cols-[0.95fr_1fr]">
                    <div className="case-card p-5">
                        <div className="rounded-[28px] bg-slate-50 p-4">
                            <img src={product.image} alt={product.name} className="h-[460px] w-full rounded-[24px] object-contain" />
                        </div>
                    </div>
                    <div className="case-card p-8">
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">Customize</p>
                        <h1 className="mt-4 text-5xl font-semibold text-slate-900">{product.name}</h1>
                        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-500">
                            Upload your image or share the design instructions you want printed. We’ll keep the same premium protection while making it personal.
                        </p>

                        <form className="mt-8 space-y-5" onSubmit={submit}>
                            <div className="flex items-center gap-4">
                                <span className="text-lg font-semibold text-slate-900">Quantity</span>
                                <QuantitySelector value={form.data.quantity} onChange={(value) => form.setData('quantity', value)} />
                            </div>
                            <Textarea
                                label="Design Notes"
                                value={form.data.customization_note}
                                onChange={(event) => form.setData('customization_note', event.target.value)}
                                error={form.errors.customization_note}
                                placeholder="Describe the artwork, initials, or layout you want on the case."
                            />
                            <Input
                                label="Upload Artwork"
                                type="file"
                                onChange={(event) => form.setData('customization_image', event.target.files[0])}
                                error={form.errors.customization_image}
                            />
                            <Button type="submit" className="w-full" disabled={form.processing}>
                                Add Customized Case to Cart
                            </Button>
                        </form>
                    </div>
                </div>
            </section>
        </StoreLayout>
    );
}
