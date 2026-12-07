export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md mx-4 max-h-[90vh] flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <Button variant="ghost" onClick={onClose} className="text-xl">×</Button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
        <div className="p-4 border-t flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
        </div>
      </div>
    </div>
  );
}

function Button({ children, onClick, variant = "primary", className = "" }) {
  const base = "px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50";
  const v = { primary: "bg-brand-600 text-white hover:bg-brand-700", secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300", outline: "border border-gray-300 text-gray-700 hover:bg-gray-50", ghost: "text-gray-600 hover:bg-gray-100" };
  return <button onClick={onClick} className={`${base} ${v[variant]} ${className}`}>{children}</button>;
}
