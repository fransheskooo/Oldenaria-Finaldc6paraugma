export default function Textarea({ label, error, className = '', ...props }) {
    return (
        <label className="block">
            {label && <span className="case-label">{label}</span>}
            <textarea className={`case-input min-h-28 resize-none ${className}`} {...props} />
            {error ? <span className="mt-2 block text-sm text-rose-500">{error}</span> : null}
        </label>
    );
}
