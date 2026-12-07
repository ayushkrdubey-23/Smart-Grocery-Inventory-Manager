export default function Pagination({ page, total, onChange, limit = 20 }) {
  const pages = Math.ceil(total / limit);
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-between gap-2">
      <Button onClick={() => onChange(Math.max(1, page - 1))} disabled={page <= 1}>Prev</Button>
      <span className="text-sm text-gray-600">Page {page} of {pages}</span>
      <Button onClick={() => onChange(Math.min(pages, page + 1))} disabled={page >= pages}>Next</Button>
    </div>
  );
}

function Button({ children, onClick, disabled, className = "" }) {
  const base = "px-3 py-1 rounded border text-sm transition-colors disabled:opacity-50 disabled:pointer-events-none";
  return <button onClick={onClick} disabled={disabled} className={`${base} border-gray-300 bg-white hover:bg-gray-50 ${className}`}>{children}</button>;
}
