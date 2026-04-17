import { statusClasses } from '../lib/format';

export default function Badge({ children, status, className = '' }) {
    return <span className={`case-badge ${statusClasses(status || children)} ${className}`}>{children}</span>;
}
