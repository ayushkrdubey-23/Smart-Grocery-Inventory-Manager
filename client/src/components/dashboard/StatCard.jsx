import { TrendingUp, AlertCircle, Clock, ShoppingCart } from "lucide-react";

const ICONS = { total: TrendingUp, low: AlertCircle, expiry: Clock, shopping: ShoppingCart };

export default function StatCard({ title, value, icon = "total", delta }) {
  const Icon = ICONS[icon] || TrendingUp;
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {delta && <p className="text-xs text-brand-600 mt-1">{delta}</p>}
        </div>
        <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center text-brand-600">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}
