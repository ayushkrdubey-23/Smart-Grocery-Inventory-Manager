import { PieChart as RCPieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import { useTheme } from "../../context/ThemeContext";

export default function CategoryChart({ data }) {
  const { theme } = useTheme();
  const chartData = data || [{ category: "Other", count: 0 }];
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Category Distribution</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RCPieChart>
            <Tooltip />
            <Pie data={chartData} dataKey="count" cx="50%" cy="50%" outerRadius={80} />
          </RCPieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
