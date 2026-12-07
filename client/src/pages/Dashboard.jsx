import { useState, useEffect } from "react";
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Manage your grocery inventory</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Products" value={data?.totalProducts ?? 0} icon="total" />
        <StatCard title="Available Quantity" value={data?.totalAvailableQuantity ?? 0} icon="total" />
        <StatCard title="Low Stock" value={data?.lowStockCount ?? 0} icon="low" />
        <StatCard title="Expiring Soon" value={data?.expiringSoonCount ?? 0} icon="expiry" />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2"><InventoryChart data={data?.byCategory} /></div>
        <SpendingChart data={data?.monthly} />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <CategoryChart data={data?.byCategory} />
        <RecentActivity activities={data?.recentActivity || []} />
        <QuickActions />
      </div>
    </div>
  );
}
