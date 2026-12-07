import { useState, useEffect } from "react";
import { Clock, AlertCircle } from "lucide-react";
import alertService from "../services/alertService";

const TABS = [
  { key: "expired", label: "Expired", icon: AlertCircle, color: "text-red-600" },
  { key: "expires-today", label: "Today", icon: Clock, color: "text-orange-600" },
  { key: "expires-within-3-days", label: "3 Days", icon: Clock, color: "text-amber-600" },
  { key: "expires-within-7-days", label: "7 Days", icon: Clock, color: "text-yellow-600" },
  { key: "expires-within-30-days", label: "30 Days", icon: Clock, color: "text-blue-600" },
];

export default function ExpiryMonitor() {
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState("expires-within-7-days");
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    alertService.expiry(householdId).then((res) => {
      const all = res.data.data;
      setItems(all.filter((i) => i.expiryStatus === tab));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [tab, householdId]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Expiry Monitor</h1>
        <p className="text-gray-500">Track products nearing expiry</p>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
              tab === t.key ? `bg-brand-600 text-white border-brand-600` : `bg-white text-gray-600 border-gray-200 hover:border-gray-300`
            }`}
          >
            <t.icon className={`w-4 h-4 ${t.color}`} /> {t.label}
          </button>
        ))}
      </div>
      {loading ? <div className="h-80 flex items-center justify-center">Loading...</div> : items.length === 0 ? (
        <div className="text-center py-20 text-green-600 font-medium">No items in this category.</div>
      ) : (
        <div className="grid gap-3">
          {items.map((i) => (
            <div key={i._id} className="bg-white p-4 rounded-xl border border-gray-100 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{i.name}</p>
                <p className="text-sm text-gray-500">{new Date(i.expiryDate).toLocaleDateString()}</p>
              </div>
              <span className="text-xs font-medium px-2 py-1 rounded bg-red-100 text-red-700">URGENT</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
