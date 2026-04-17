export default function ConfirmDialog({ open, title, description, onCancel, onConfirm, confirmLabel = 'Confirm' }) {
    if (!open) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 p-4">
            <div className="case-card w-full max-w-md p-6">
                <h3 className="text-2xl font-semibold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
                <div className="mt-6 flex justify-end gap-3">
                    <button className="case-button-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                    <button className="rounded-full bg-rose-500 px-5 py-3 text-sm font-semibold text-white" onClick={onConfirm}>
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
