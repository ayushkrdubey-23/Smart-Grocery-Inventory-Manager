import { Bell } from "lucide-react";
import { useNotifications } from "../../hooks/useNotifications";

export default function NotificationBell() {
  const { notifications, unreadCount, markRead } = useNotifications();
  return (
    <div className="relative">
      <button className="relative p-2 text-gray-600 hover:text-brand-600" aria-label="Notifications">
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />}
      </button>
      <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg py-2">
        <h3 className="px-4 py-2 text-sm font-bold text-gray-900 border-b">Notifications ({unreadCount})</h3>
        <div className="max-h-60 overflow-y-auto">
          {notifications.length === 0 ? (
            <p className="px-4 py-3 text-sm text-gray-500">No notifications.</p>
          ) : (
            <ul>
              {notifications.map((n) => (
                <li key={n._id} className="px-4 py-3 border-b last:border-0">
                  <p className="text-sm text-gray-900">{n.title}</p>
                  <p className="text-xs text-gray-500">{n.message}</p>
                  <button
                    onClick={() => markRead(n._id)}
                    className="text-xs text-brand-600 mt-1 hover:underline"
                  >
                    Mark as read
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
