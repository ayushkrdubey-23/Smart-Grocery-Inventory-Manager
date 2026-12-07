import { useState, useEffect } from "react";
import StatCard from "../components/dashboard/StatCard";
import CategoryChart from "../components/dashboard/CategoryChart";
import SpendingChart from "../components/dashboard/SpendingChart";
import reportService from "../services/reportService";

export default function Analytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    reportService.inventory(householdId).then((res) => {
      setStats({ items: res.data.data || [] });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [householdId]);

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;

  const totalValue = (stats?.items || []).reduce((s, i) => s + (i.quantity || 0) * (i.purchasePrice || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-500">Inventory insights and trends</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Inventory Value" value={`$${totalValue.toFixed(2)}`} />
        <StatCard title="Products" value={stats?.items?.length || 0} />
        <StatCard title="Categories" value={[new Set((stats?.items || []).map((i) => i.category))].size} />
        <StatCard title="Low Stock" value={(stats?.items || []).filter((i) => i.quantity <= i.minStock).length} />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <CategoryChart data={[]} />
        <SpendingChart data={[]} />
      </div>
    </div>
  );
}
