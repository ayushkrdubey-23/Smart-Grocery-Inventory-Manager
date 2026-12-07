import { Link } from "react-router-dom";
import { Package, AlertCircle, Clock } from "lucide-react";
import formatCurrency from "../../utils/formatCurrency";
import formatDate from "../../utils/formatDate";

export default function InventoryCard({ item }) {
  const low = item.quantity <= item.minStock;
  const expired = item.expiryDate && new Date(item.expiryDate) < new Date();
  return (
    <Link to={`/inventory/${item._id}`} className="block bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-gray-400" />
          <h3 className="font-semibold text-gray-900">{item.name}</h3>
        </div>
        {expired && <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">Expired</span>}
      </div>
      <p className="text-sm text-gray-500 mb-3">{item.category}</p>
      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
        <div>
          <p className="text-gray-500 text-xs uppercase">Quantity</p>
          <p className="font-medium">{item.quantity} {item.unit}</p>
        </div>
        <div>
          <p className="text-gray-500 text-xs uppercase">Min Stock</p>
          <p className="font-medium">{item.minStock} {item.unit}</p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className={`font-semibold ${low ? "text-red-600" : "text-brand-600"}`}>
          {low ? "LOW STOCK" : "OK"}
        </span>
        <span className="text-gray-500">{formatCurrency(item.purchasePrice)}</span>
      </div>
    </Link>
  );
}
