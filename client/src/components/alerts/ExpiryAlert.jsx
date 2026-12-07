import { useState, useEffect } from "react";
import { Clock } from "lucide-react";
import alertService from "../../services/alertService";

export default function ExpiryAlert({ householdId }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    try {
      const res = await alertService.expiry(householdId);
      setItems(res.data.data);
    } catch (e) {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, [householdId]);

  return (
    <div className="bg-orange-50 rounded-xl border border-orange-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <Clock className="w-5 h-5 text-orange-600" />
        <h3 className="font-semibold text-orange-800">Expiry Monitor</h3>
      </div>
      {loading ? (
        <div className="text-sm text-gray-500">Loading...</div>
      ) : items.length === 0 ? (
        <p className="text-green-700 text-sm">No items expiring soon.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((i) => {
            const status = i.expiryStatus || "safe";
            const color = status === "expired" ? "red" : status === "expires-today" ? "orange" : "yellow";
            return (
              <li key={i._id} className="flex items-center justify-between text-sm bg-white p-3 rounded border border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">{i.name}</p>
                  <p className={`text-xs font-medium capitalize text-${color}-600`}>{status.replace(/-/g, " ")}</p>
                </div>
                <span className="text-xs text-gray-500">{new Date(i.expiryDate).toLocaleDateString()}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
