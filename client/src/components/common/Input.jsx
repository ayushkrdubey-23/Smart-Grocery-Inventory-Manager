export default function Input({ id: idProp, label, type = "text", value, onChange, placeholder, required, error, className = "" }) {
  const id = idProp || label?.replace(/\s+/g, "-").toLowerCase() || "input";
  return (
    <div className="mb-4">
      {label && <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <input
        id={id}
        type={type}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition ${error ? "border-red-500" : "border-gray-300"} ${className}`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
