export default function RecentActivity({ activities = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Recent Activities</h3>
      {activities.length === 0 ? (
        <p className="text-gray-500 text-sm">No recent activities.</p>
      ) : (
        <ul className="space-y-3">
          {activities.map((a, i) => (
            <li key={i} className="flex items-center gap-3 text-sm border-b pb-2 last:border-0">
              <span className="text-gray-400">{a.time || ""}</span>
              <span className="text-gray-700">{a.action}</span>
              <span className="ml-auto text-gray-500">{a.item || ""}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
