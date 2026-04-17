import { Link, router, usePage } from '@inertiajs/react';
import { formatCurrency } from '../lib/format';
import Badge from './Badge';
import Button from './Button';
import Card from './Card';

export default function ProductCard({ product, actionLabel = 'Add', compact = false }) {
    const { auth } = usePage().props;
    
    const handleAction = () => {
        if (actionLabel === 'View') {
            window.location.href = `/products/${product.slug}`;
            return;
        }
        
        // Add to Cart logic
        if (!auth.user) {
            window.location.href = '/login';
            return;
        }
        router.post('/cart', {
            product_id: product.id,
            quantity: 1,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <Card className={`overflow-hidden p-4 ${compact ? '' : 'h-full'}`}>
            <Link href={`/products/${product.slug}`} className="block">
                <div className="rounded-[24px] bg-slate-50 p-4">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="mx-auto h-52 w-full rounded-[20px] object-contain"
                    />
                </div>
            </Link>
            <div className="mt-4 space-y-3">
                <Badge className="bg-blue-50 text-blue-700">{product.tag}</Badge>
                <div className="space-y-1">
                    <Link href={`/products/${product.slug}`} className="text-xl font-semibold text-slate-900">
                        {product.name}
                    </Link>
                    <p className="text-2xl font-bold text-slate-900">{formatCurrency(product.price)}</p>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <Badge status={product.status}>{product.status}</Badge>
                    {product.stock > 0 ? (
                        <Button className="px-4 py-2 text-xs" onClick={handleAction}>
                            {actionLabel}
                        </Button>
                    ) : (
                        <Button className="px-4 py-2 text-xs" disabled>
                            Sold Out
                        </Button>
                    )}
                </div>
            </div>
        </Card>
    );
}
