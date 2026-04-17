import { Head, Link } from '@inertiajs/react';
import Badge from '../Components/Badge';
import Button from '../Components/Button';
import ProductCard from '../Components/ProductCard';
import StoreLayout from '../Layouts/StoreLayout';
import { formatCurrency } from '../lib/format';

export default function Home({ heroProduct, featuredProducts, categories }) {
    return (
        <StoreLayout>
            <Head title="CaseCraft" />

            <section className="case-container pt-8">
                <div className="grid gap-6 lg:grid-cols-[1.2fr_0.95fr]">
                    <div className="case-panel relative overflow-hidden p-8 lg:p-10">
                        <Badge className="bg-white text-blue-700">Modern • Protective • Customizable</Badge>
                        <h1 className="mt-6 max-w-xl text-5xl font-semibold leading-tight lg:text-6xl">
                            Protect Your Phone in Style
                        </h1>
                        <p className="mt-5 max-w-xl text-base leading-8 text-blue-100/80">
                            Premium phone cases with sleek materials, shockproof protection, customized designs, and precise fits for iPhone, Samsung, Xiaomi, and more.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link href="/shop" className="case-button-secondary">
                                Shop Now
                            </Link>
                            <Link href="/shop?category=custom-cases" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                                Explore Categories
                            </Link>
                        </div>

                        {heroProduct ? (
                            <div className="mt-8 max-w-xs rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur">
                                <p className="text-sm text-blue-100/70">Featured Drop</p>
                                <p className="mt-2 text-3xl font-semibold">{heroProduct.name}</p>
                                <p className="mt-2 text-4xl font-bold">{formatCurrency(heroProduct.price)}</p>
                                <p className="mt-3 text-sm leading-6 text-blue-100/70">{heroProduct.short_description}</p>
                            </div>
                        ) : null}
                    </div>

                    {heroProduct ? (
                        <div className="case-card overflow-hidden p-4">
                            <div className="rounded-[28px] bg-slate-100 p-4">
                                <img src={heroProduct.image} alt={heroProduct.name} className="h-[320px] w-full rounded-[24px] object-contain" />
                            </div>
                            <div className="flex items-center justify-between px-2 pt-5">
                                <div>
                                    <p className="text-sm text-slate-400">Best Seller</p>
                                    <h2 className="mt-1 text-3xl font-semibold text-slate-900">{heroProduct.name}</h2>
                                </div>
                                <p className="text-3xl font-bold text-slate-900">{formatCurrency(heroProduct.price)}</p>
                            </div>
                        </div>
                    ) : null}
                </div>
            </section>

            <section className="case-container pt-8">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-4xl font-semibold text-slate-900">Featured Phone Cases</h2>
                    <p className="text-sm font-medium text-slate-400">Trending designs this week</p>
                </div>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} actionLabel="View" />
                    ))}
                </div>
            </section>

            <section className="case-container py-8">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-4xl font-semibold text-slate-900">Category Highlights</h2>
                    <p className="text-sm font-medium text-slate-400">Shop by style and protection level</p>
                </div>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/shop?category=${category.slug}`}
                            className="rounded-[26px] p-6 text-white shadow-[var(--shadow-case)] transition hover:-translate-y-1"
                            style={{ background: `linear-gradient(135deg, ${category.accent_from}, ${category.accent_to})` }}
                        >
                            <div className="mb-6 h-4 w-36 rounded-full bg-white/15" />
                            <h3 className="text-3xl font-semibold">{category.name}</h3>
                            <p className="mt-3 text-sm leading-7 text-white/80">{category.description}</p>
                        </Link>
                    ))}
                </div>
            </section>
        </StoreLayout>
    );
}
