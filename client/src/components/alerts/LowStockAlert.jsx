import { useState, useEffect } from "react";
import { AlertCircle } from "lucide-react";
import alertService from "../../services/alertService";

export default function LowStockAlert({ householdId, onAddToList }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    try {
      const res = await alertService.lowStock(householdId);
      setItems(res.data.data);
    } catch (e) {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, [householdId]);

  return (
    <div className="bg-red-50 rounded-xl border border-red-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <AlertCircle className="w-5 h-5 text-red-600" />
        <h3 className="font-semibold text-red-800">Low Stock Alerts</h3>
      </div>
      {loading ? (
        <div className="text-sm text-gray-500">Loading...</div>
      ) : items.length === 0 ? (
        <p className="text-green-700 text-sm">All products are stocked.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((i) => (
            <li key={i._id} className="flex items-center justify-between text-sm bg-white p-3 rounded border border-gray-100">
              <div>
                <p className="font-medium text-gray-900">{i.name}</p>
                <p className="text-xs text-gray-500">{i.quantity} / min {i.minStock} {i.unit}</p>
              </div>
              <button
                onClick={() => onAddToList?.(i)}
                className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
              >
                Add to List
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
