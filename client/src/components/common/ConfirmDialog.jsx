export default function ConfirmDialog({ isOpen, onConfirm, onCancel, title = "Confirm action", message = "Are you sure?", confirmLabel = "Delete" }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-4 p-6">
        <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-6">{message}</p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}

function Button({ children, onClick, variant = "primary", className = "" }) {
  const base = "px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50";
  const v = { primary: "bg-brand-600 text-white hover:bg-brand-700", outline: "border border-gray-300 text-gray-700 hover:bg-gray-50" };
  return <button onClick={onClick} className={`${base} ${v[variant]} ${className}`}>{children}</button>;
}
