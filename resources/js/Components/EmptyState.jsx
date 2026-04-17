import Button from './Button';

export default function EmptyState({ title, description, actionLabel, actionHref, icon = '○' }) {
    return (
        <div className="case-card flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-600">
                {icon}
            </div>
            <h3 className="text-2xl font-semibold text-slate-900">{title}</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">{description}</p>
            {actionLabel ? (
                <a href={actionHref} className="mt-6">
                    <Button>{actionLabel}</Button>
                </a>
            ) : null}
        </div>
    );
}
