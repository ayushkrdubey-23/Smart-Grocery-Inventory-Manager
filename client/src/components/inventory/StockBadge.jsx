export default function StockBadge({ item }) {
  const low = item.quantity <= item.minStock;
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${low ? "bg-red-100 text-red-700 border border-red-200" : "bg-brand-100 text-brand-700 border border-brand-200"}`}>
      {low ? "Low Stock" : "In Stock"}
    </span>
  );
}
