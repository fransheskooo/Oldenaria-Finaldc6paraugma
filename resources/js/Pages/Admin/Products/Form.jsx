import { Head, Link, useForm } from '@inertiajs/react';
import Button from '../../../Components/Button';
import Input from '../../../Components/Input';
import Select from '../../../Components/Select';
import Textarea from '../../../Components/Textarea';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function ProductForm({ product, brands, categories }) {
    const isEdit = Boolean(product);
    const form = useForm({
        name: product?.name || '',
        slug: product?.slug || '',
        sku: product?.sku || '',
        category_id: product?.category_id || categories[0]?.id || '',
        brand_id: product?.brand_id || brands[0]?.id || '',
        short_description: product?.short_description || '',
        description: product?.description || '',
        price: product?.price || '',
        compare_at_price: product?.compare_at_price || '',
        compatibility: product?.compatibility || '',
        material: product?.material || '',
        protection: product?.protection || '',
        warranty: product?.warranty || '',
        rating: product?.rating || 4.8,
        review_count: product?.review_count || 0,
        status: product?.status || 'active',
        featured: product?.featured || false,
        is_customizable: product?.is_customizable || false,
        quantity: product?.quantity || 0,
        low_stock_threshold: product?.low_stock_threshold || 5,
        keywords: product?.keywords || '',
        images: [],
        remove_image_ids: [],
    });

    const previews = product?.images || [];

    const submit = (event) => {
        event.preventDefault();
        const options = { forceFormData: true };
        if (isEdit) {
            form.post(`/admin/products/${product.id}?_method=PUT`, options);
        } else {
            form.post('/admin/products', options);
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Edit Product' : 'Add Product'} />
            <section className="case-container py-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-semibold text-slate-900">{isEdit ? 'Edit Product' : 'Add Product'}</h1>
                        <p className="mt-2 text-sm text-slate-400">Use the same CaseCraft visual system for every catalog entry.</p>
                    </div>
                    <Link href="/admin/products" className="case-button-secondary">
                        Back
                    </Link>
                </div>

                <form className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]" onSubmit={submit}>
                    <div className="case-card p-6">
                        <div className="grid gap-4 md:grid-cols-2">
                            <Input label="Product Name" value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} error={form.errors.name} />
                            <Input label="Slug" value={form.data.slug} onChange={(event) => form.setData('slug', event.target.value)} error={form.errors.slug} />
                            <Input label="SKU" value={form.data.sku} onChange={(event) => form.setData('sku', event.target.value)} error={form.errors.sku} />
                            <Input label="Compatibility" value={form.data.compatibility} onChange={(event) => form.setData('compatibility', event.target.value)} error={form.errors.compatibility} />
                            <Select label="Brand" value={form.data.brand_id} onChange={(event) => form.setData('brand_id', event.target.value)} error={form.errors.brand_id} options={brands.map((brand) => ({ value: brand.id, label: brand.name }))} />
                            <Select label="Category" value={form.data.category_id} onChange={(event) => form.setData('category_id', event.target.value)} error={form.errors.category_id} options={categories.map((category) => ({ value: category.id, label: category.name }))} />
                            <Input label="Price" type="number" step="0.01" value={form.data.price} onChange={(event) => form.setData('price', event.target.value)} error={form.errors.price} />
                            <Input label="Compare At Price" type="number" step="0.01" value={form.data.compare_at_price} onChange={(event) => form.setData('compare_at_price', event.target.value)} error={form.errors.compare_at_price} />
                            <Input label="Material" value={form.data.material} onChange={(event) => form.setData('material', event.target.value)} error={form.errors.material} />
                            <Input label="Protection" value={form.data.protection} onChange={(event) => form.setData('protection', event.target.value)} error={form.errors.protection} />
                            <Input label="Warranty" value={form.data.warranty} onChange={(event) => form.setData('warranty', event.target.value)} error={form.errors.warranty} />
                            <Select label="Status" value={form.data.status} onChange={(event) => form.setData('status', event.target.value)} error={form.errors.status} options={[{ value: 'active', label: 'Active' }, { value: 'hidden', label: 'Hidden' }]} />
                            <div className="md:col-span-2">
                                <Input label="Short Description" value={form.data.short_description} onChange={(event) => form.setData('short_description', event.target.value)} error={form.errors.short_description} />
                            </div>
                            <div className="md:col-span-2">
                                <Textarea label="Description" value={form.data.description} onChange={(event) => form.setData('description', event.target.value)} error={form.errors.description} />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="case-card p-6">
                            <h2 className="text-2xl font-semibold text-slate-900">Inventory</h2>
                            <div className="mt-4 space-y-4">
                                <Input label="Quantity" type="number" value={form.data.quantity} onChange={(event) => form.setData('quantity', event.target.value)} error={form.errors.quantity} />
                                <Input label="Low Stock Threshold" type="number" value={form.data.low_stock_threshold} onChange={(event) => form.setData('low_stock_threshold', event.target.value)} error={form.errors.low_stock_threshold} />
                                <Input label="Keywords" value={form.data.keywords} onChange={(event) => form.setData('keywords', event.target.value)} error={form.errors.keywords} />
                                <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                                    <label className="flex items-center gap-2">
                                        <input type="checkbox" checked={form.data.featured} onChange={(event) => form.setData('featured', event.target.checked)} />
                                        Featured
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <input type="checkbox" checked={form.data.is_customizable} onChange={(event) => form.setData('is_customizable', event.target.checked)} />
                                        Customizable
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="case-card p-6">
                            <h2 className="text-2xl font-semibold text-slate-900">Upload Images</h2>
                            <Input type="file" multiple onChange={(event) => form.setData('images', [...event.target.files])} error={form.errors['images.0']} className="mt-4" />
                            {previews.length ? (
                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    {previews.map((image) => (
                                        <label key={image.id} className="overflow-hidden rounded-[22px] border border-slate-200 p-2">
                                            <img src={image.path} alt="" className="h-28 w-full rounded-[18px] object-cover" />
                                            <span className="mt-2 flex items-center gap-2 text-xs font-semibold text-slate-500">
                                                <input
                                                    type="checkbox"
                                                    checked={form.data.remove_image_ids.includes(image.id)}
                                                    onChange={(event) => {
                                                        const next = event.target.checked
                                                            ? [...form.data.remove_image_ids, image.id]
                                                            : form.data.remove_image_ids.filter((id) => id !== image.id);
                                                        form.setData('remove_image_ids', next);
                                                    }}
                                                />
                                                Remove
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            ) : null}
                        </div>

                        <Button type="submit" className="w-full" disabled={form.processing}>
                            {isEdit ? 'Update Product' : 'Create Product'}
                        </Button>
                    </div>
                </form>
            </section>
        </AdminLayout>
    );
}
