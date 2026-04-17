import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import EmptyState from '../../Components/EmptyState';
import Input from '../../Components/Input';
import Pagination from '../../Components/Pagination';
import ProductCard from '../../Components/ProductCard';
import Select from '../../Components/Select';
import StoreLayout from '../../Layouts/StoreLayout';

export default function ShopIndex({ filters, products, brands, categories }) {
    const [search, setSearch] = useState(filters.search || '');
    const [brand, setBrand] = useState(filters.brand || '');
    const [category, setCategory] = useState(filters.category || '');
    const [sort, setSort] = useState(filters.sort || 'price_low');

    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                '/shop',
                {
                    search,
                    brand,
                    category,
                    sort,
                },
                { preserveState: true, replace: true },
            );
        }, 250);

        return () => clearTimeout(timeout);
    }, [search, brand, category, sort]);

    return (
        <StoreLayout>
            <Head title="Shop" />
            <section className="case-container py-8">
                <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <h1 className="text-4xl font-semibold text-slate-900">Product Listing</h1>
                        <p className="mt-2 text-sm font-medium text-slate-400">Browse all phone cases</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-4 lg:min-w-[760px]">
                        <Input placeholder="Search phone cases, brands, colors..." value={search} onChange={(event) => setSearch(event.target.value)} />
                        <Select value={brand} onChange={(event) => setBrand(event.target.value)} options={[{ value: '', label: 'Brand Filter' }, ...brands.map((item) => ({ value: item.slug, label: item.name }))]} />
                        <Select value={category} onChange={(event) => setCategory(event.target.value)} options={[{ value: '', label: 'Category' }, ...categories.map((item) => ({ value: item.slug, label: item.name }))]} />
                        <Select
                            value={sort}
                            onChange={(event) => setSort(event.target.value)}
                            options={[
                                { value: 'price_low', label: 'Sort By Price: Low to High' },
                                { value: 'price_high', label: 'Sort By Price: High to Low' },
                                { value: 'latest', label: 'Newest First' },
                            ]}
                        />
                    </div>
                </div>

                {products.data.length ? (
                    <>
                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                            {products.data.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                        <div className="mt-8">
                            <Pagination links={products.meta.links} />
                        </div>
                    </>
                ) : (
                    <EmptyState
                        title="No products found"
                        description="Try a different search term, brand, or category filter to find the right case."
                        actionLabel="Clear Filters"
                        actionHref="/shop"
                        icon="⌕"
                    />
                )}
            </section>
        </StoreLayout>
    );
}
