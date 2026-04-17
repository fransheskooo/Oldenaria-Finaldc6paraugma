export default function Button({
    children,
    className = '',
    variant = 'primary',
    type = 'button',
    disabled = false,
    ...props
}) {
    const variants = {
        primary: 'case-button-primary',
        secondary: 'case-button-secondary',
        subtle: 'inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100',
        danger: 'inline-flex items-center justify-center rounded-full bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:bg-rose-600',
    };

    return (
        <button
            type={type}
            disabled={disabled}
            className={`${variants[variant]} ${disabled ? 'cursor-not-allowed opacity-60' : ''} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
