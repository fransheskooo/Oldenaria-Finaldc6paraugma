export default function Card({ children, className = '' }) {
    return <div className={`case-card ${className}`}>{children}</div>;
}
