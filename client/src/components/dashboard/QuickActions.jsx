import { Link } from "react-router-dom";
import { Plus, ShoppingCart, Clock, AlertCircle } from "lucide-react";

const ACTIONS = [
  { to: "/inventory/add", label: "Add Grocery", icon: Plus, color: "bg-brand-50 text-brand-600" },
  { to: "/shopping-list", label: "View Shopping List", icon: ShoppingCart, color: "bg-blue-50 text-blue-600" },
  { to: "/smart-restock", label: "Smart Restock", icon: Clock, color: "bg-indigo-50 text-indigo-600" },
  { to: "/alerts/low-stock", label: "Low Stock Alerts", icon: AlertCircle, color: "bg-red-50 text-red-600" },
];

export default function QuickActions() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ACTIONS.map((a) => (
          <Link
            key={a.to}
            to={a.to}
            className={`flex flex-col items-center gap-2 px-4 py-3 rounded-xl ${a.color} hover:shadow-sm transition`}
          >
            <a.icon className="w-5 h-5" />
            <span className="text-sm font-medium">{a.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
