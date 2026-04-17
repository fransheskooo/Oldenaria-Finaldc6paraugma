export default function Input({ label, error, className = '', ...props }) {
    return (
        <label className="block">
            {label && <span className="case-label">{label}</span>}
            <input className={`case-input ${className}`} {...props} />
            {error ? <span className="mt-2 block text-sm text-rose-500">{error}</span> : null}
        </label>
    );
}
