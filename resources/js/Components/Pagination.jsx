import { Link } from '@inertiajs/react';

export default function Pagination({ links = [] }) {
    const items = links.filter((link) => link.label !== '&laquo; Previous' && link.label !== 'Next &raquo;');

    if (items.length <= 1) {
        return null;
    }

    return (
        <div className="flex flex-wrap items-center justify-center gap-3">
            {items.map((link, index) =>
                link.url ? (
                    <Link
                        key={`${link.label}-${index}`}
                        href={link.url}
                        className={`flex h-10 min-w-10 items-center justify-center rounded-full border px-4 text-sm font-semibold transition ${
                            link.active
                                ? 'border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span
                        key={`${link.label}-${index}`}
                        className="flex h-10 min-w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-100 px-4 text-sm font-semibold text-slate-400"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ),
            )}
        </div>
    );
}
