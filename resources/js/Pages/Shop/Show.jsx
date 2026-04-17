import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Badge from '../../Components/Badge';
import Button from '../../Components/Button';
import ProductCard from '../../Components/ProductCard';
import QuantitySelector from '../../Components/QuantitySelector';
import StoreLayout from '../../Layouts/StoreLayout';
import { formatCurrency } from '../../lib/format';

export default function ShopShow({ product, relatedProducts }) {
    const { auth } = usePage().props;
    const [activeImage, setActiveImage] = useState(product.images[0]?.image || product.image);
    const [quantity, setQuantity] = useState(1);
    const form = useForm({
        product_id: product.id,
        quantity: 1,
    });

    const submit = () => {
        if (!auth.user) {
            window.location.href = '/login';
            return;
        }
        form.transform((data) => ({ ...data, quantity })).post('/cart', {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <StoreLayout>
            <Head title={product.name} />
            <section className="case-container py-8">
                <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
                    <div className="case-card p-4">
                        <div className="rounded-[28px] bg-slate-50 p-4">
                            <img src={activeImage} alt={product.name} className="h-[440px] w-full rounded-[24px] object-contain" />
                        </div>
                        <div className="mt-4 grid grid-cols-4 gap-3">
                            {product.images.map((image) => (
                                <button
                                    key={image.id}
                                    className={`overflow-hidden rounded-[20px] border p-1 ${activeImage === image.image ? 'border-blue-600' : 'border-slate-200'}`}
                                    onClick={() => setActiveImage(image.image)}
                                >
                                    <img src={image.image} alt={image.alt} className="h-20 w-full rounded-[16px] object-contain" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="case-card p-8">
                        <Badge className="bg-blue-50 text-blue-700">{product.category} • {product.compatibility}</Badge>
                        <h1 className="mt-5 text-5xl font-semibold text-slate-900">{product.name}</h1>
                        <p className="mt-4 text-lg font-semibold text-amber-500">★★★★★ {product.rating}</p>
                        <div className="mt-3 flex items-center justify-between">
                            <p className="text-5xl font-bold text-slate-900">{formatCurrency(product.price)}</p>
                            <Badge status={product.status}>{product.status}</Badge>
                        </div>
                        <p className="mt-6 text-base leading-8 text-slate-500">{product.short_description || product.description}</p>

                        <div className="mt-8">
                            <p className="text-xl font-semibold text-slate-900">Description</p>
                            <p className="mt-3 text-base leading-8 text-slate-500">{product.description}</p>
                        </div>

                        <div className="mt-8 flex items-center gap-4">
                            <span className="text-lg font-semibold text-slate-900">Quantity</span>
                            <QuantitySelector value={quantity} onChange={setQuantity} max={Math.max(1, product.stock)} />
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Button onClick={submit} className="flex-1" disabled={product.stock < 1 || form.processing}>
                                Add to Cart
                            </Button>
                            {product.is_customizable ? (
                                <Link href={`/customize/${product.slug}`} className="case-button-secondary">
                                    Customize
                                </Link>
                            ) : null}
                        </div>

                        <div className="case-card mt-8 px-5 py-4">
                            <div className="grid gap-4 text-sm font-semibold text-slate-500">
                                <div className="flex justify-between gap-4"><span>Material</span><span className="text-slate-900">{product.material}</span></div>
                                <div className="flex justify-between gap-4"><span>Protection</span><span className="text-slate-900">{product.protection}</span></div>
                                <div className="flex justify-between gap-4"><span>Warranty</span><span className="text-slate-900">{product.warranty}</span></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-10">
                    <h2 className="mb-5 text-3xl font-semibold text-slate-900">You might also like</h2>
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {relatedProducts.map((item) => (
                            <ProductCard key={item.id} product={item} />
                        ))}
                    </div>
                </div>
            </section>
        </StoreLayout>
    );
}
