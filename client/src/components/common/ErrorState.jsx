export default function ErrorState({ message, onRetry }) {
  return (
    <div className="text-center py-12">
      <h3 className="text-lg font-medium text-gray-900 mb-2">Error</h3>
      <p className="text-red-500 mb-6">{message}</p>
      {onRetry && <button onClick={onRetry} className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">Retry</button>}
    </div>
  );
}
