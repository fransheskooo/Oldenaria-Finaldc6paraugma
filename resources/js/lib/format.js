export function formatCurrency(value) {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        maximumFractionDigits: 0,
    }).format(Number(value || 0));
}

export function statusClasses(status) {
    const styles = {
        active: 'bg-emerald-100 text-emerald-700',
        pending: 'bg-amber-100 text-amber-700',
        paid: 'bg-blue-100 text-blue-700',
        shipped: 'bg-cyan-100 text-cyan-700',
        completed: 'bg-emerald-100 text-emerald-700',
        low_stock: 'bg-orange-100 text-orange-700',
        hidden: 'bg-slate-100 text-slate-600',
        'in stock': 'bg-emerald-100 text-emerald-700',
        'out of stock': 'bg-rose-100 text-rose-700',
    };

    return styles[String(status).toLowerCase()] || 'bg-slate-100 text-slate-700';
}
