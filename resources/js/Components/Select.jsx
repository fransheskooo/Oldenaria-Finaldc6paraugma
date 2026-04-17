export default function Select({ label, error, options = [], className = '', ...props }) {
    return (
        <label className="block">
            {label && <span className="case-label">{label}</span>}
            <select className={`case-input ${className}`} {...props}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error ? <span className="mt-2 block text-sm text-rose-500">{error}</span> : null}
        </label>
    );
}
