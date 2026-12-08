import { useState, useEffect } from "react";
import StatCard from "../components/dashboard/StatCard";
import CategoryChart from "../components/dashboard/CategoryChart";
import SpendingChart from "../components/dashboard/SpendingChart";
import InventoryChart from "../components/dashboard/InventoryChart";
import reportService from "../services/reportService";
import dashboardService from "../services/dashboardService";

export default function Analytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    const load = async () => {
      try {
        const inventoryRes = await reportService.inventory(householdId);
        const items = inventoryRes.data.data || [];
        const summaryRes = await dashboardService.summary(householdId);
        const summary = summaryRes.data.data || {};

        setStats({
          items,
          totalItems: items.length,
          totalValue: items.reduce((s, i) => s + (i.quantity || 0) * (i.purchasePrice || 0), 0),
          categories: [...new Set(items.map((i) => i.category))].size,
          lowStock: items.filter((i) => i.quantity <= i.minStock).length,
          monthly: summary.monthly || [{ month: new Date().toLocaleString("default", { month: "short" }), spending: 0 }],
          byCategory: summary.byCategory || [],
        });
      } catch (e) {
        setStats({ items: [], totalItems: 0, totalValue: 0, categories: 0, lowStock: 0, monthly: [], byCategory: [] });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [householdId]);

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;

  const empty = stats.totalItems === 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-500">Inventory insights calculated from your saved records</p>
      </div>
      {empty ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
          <p className="text-gray-500 mb-6">No inventory data available yet.</p>
          <p className="text-sm text-gray-400">Add grocery items to see analytics and charts.</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard title="Inventory Value" value={`$${stats.totalValue.toFixed(2)}`} />
            <StatCard title="Products" value={stats.totalItems} />
            <StatCard title="Categories" value={stats.categories} />
            <StatCard title="Low Stock" value={stats.lowStock} />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <InventoryChart data={stats.byCategory} />
            <SpendingChart data={stats.monthly} />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <CategoryChart data={stats.byCategory} />
          </div>
        </>
      )}
    </div>
  );
}
