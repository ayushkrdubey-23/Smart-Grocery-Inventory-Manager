import { useState, useEffect } from "react";
import { Plus, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../components/dashboard/StatCard";
import InventoryChart from "../components/dashboard/InventoryChart";
import SpendingChart from "../components/dashboard/SpendingChart";
import CategoryChart from "../components/dashboard/CategoryChart";
import RecentActivity from "../components/dashboard/RecentActivity";
import QuickActions from "../components/dashboard/QuickActions";
import dashboardService from "../services/dashboardService";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardService.summary({ householdId: "current" }).then((res) => {
      setData(res.data.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex justify-center py-20"><div className="animate-pulse h-8 w-32 bg-gray-200 rounded" /></div>
  );

  const summary = data?.data || {};
  const empty = summary.totalProducts === 0 && summary.monthlyExpenses === 0 && summary.shoppingListPendingCount === 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Manage your grocery inventory</p>
      </div>
      {empty ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
          <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center text-brand-600 mx-auto mb-4">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">No records yet</h3>
          <p className="text-gray-500 mb-6">Start by adding your first grocery item.</p>
          <Link to="/inventory/add" className="bg-brand-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-brand-700 flex items-center justify-center gap-2 mx-auto">
            <Plus className="w-4 h-4" /> Add First Item
          </Link>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Total Products" value={summary.totalProducts ?? 0} icon="total" />
            <StatCard title="Available Quantity" value={summary.totalAvailableQuantity ?? 0} icon="total" />
            <StatCard title="Low Stock" value={summary.lowStockCount ?? 0} icon="low" />
            <StatCard title="Expiring Soon" value={summary.expiringSoonCount ?? 0} icon="expiry" />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-2"><InventoryChart data={summary.byCategory} /></div>
            <SpendingChart data={summary.monthly} />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <CategoryChart data={summary.byCategory} />
            <RecentActivity activities={summary.recentActivity || []} />
            <QuickActions />
          </div>
        </>
      )}
    </div>
  );
}
