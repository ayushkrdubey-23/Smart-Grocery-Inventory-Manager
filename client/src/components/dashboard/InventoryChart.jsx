import { BarChart as RCBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function InventoryChart({ data }) {
  const chartData = data || [{ category: "Other", count: 0 }];
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Inventory by Category</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RCBarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} />
          </RCBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
