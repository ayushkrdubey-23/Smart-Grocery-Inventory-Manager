export default function Loader({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <div className="w-5 h-5 border-3 border-gray-200 border-t-brand-600 rounded-full animate-spin" />
      <span className="text-sm text-gray-500">Loading...</span>
    </div>
  );
}
