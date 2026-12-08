import { Link } from "react-router-dom";
import { ShoppingCart, CheckCircle, Trash2 } from "lucide-react";
import formatCurrency from "../../utils/formatCurrency";

export default function ShoppingListCard({ list, onRefresh }) {
  const purchased = list.items.filter((i) => i.purchased).length;
  return (
    <Link to={`/shopping-list/${list.id ?? list._id}`} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition block">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-brand-600" />
          <h3 className="font-semibold text-gray-900">{list.name}</h3>
        </div>
        <span className={`text-xs font-medium ${list.status === "completed" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"} px-2 py-1 rounded`}>
          {list.status}
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-3">{purchased} of {list.items.length} purchased</p>
      <div className="flex justify-between items-end">
        <span className="font-bold">{formatCurrency(list.estimatedTotal)}</span>
        <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
      </div>
    </Link>
  );
}
