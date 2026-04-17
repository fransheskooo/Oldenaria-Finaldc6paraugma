import Button from './Button';

export default function QuantitySelector({ value = 1, min = 1, max = 20, onChange }) {
    const clamp = (next) => Math.max(min, Math.min(max, next));

    return (
        <div className="inline-flex items-center rounded-2xl border border-slate-200 bg-white p-1">
            <Button variant="subtle" className="h-10 w-10 rounded-xl px-0 py-0" onClick={() => onChange(clamp(value - 1))}>
                -
            </Button>
            <span className="min-w-10 text-center text-sm font-semibold text-slate-900">{value}</span>
            <Button variant="subtle" className="h-10 w-10 rounded-xl px-0 py-0" onClick={() => onChange(clamp(value + 1))}>
                +
            </Button>
        </div>
    );
}
