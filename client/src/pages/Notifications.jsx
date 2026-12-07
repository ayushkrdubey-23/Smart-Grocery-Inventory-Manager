import { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import notificationService from "../services/notificationService";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = "current-user";

  useEffect(() => {
    notificationService.list({ userId }).then((res) => { setNotifications(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, [userId]);

  const markRead = async (id) => {
    await notificationService.markRead(id);
    setNotifications(notifications.map((n) => n._id === id ? { ...n, isRead: true } : n));
  };

  const markAll = async () => {
    await notificationService.markAllRead({ userId });
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
  };

  const del = async (id) => {
    await notificationService.deleteNotification({ id, userId });
    setNotifications(notifications.filter((n) => n._id !== id));
  };

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500">Stay updated on your inventory</p>
        </div>
        <button onClick={markAll} className="text-sm text-brand-600 hover:underline">Mark all as read</button>
      </div>
      <div className="grid gap-3">
        {notifications.length === 0 ? (
          <div className="text-center py-20"><Bell className="mx-auto mb-2 text-gray-400" size={40} /><p className="text-gray-500">No notifications.</p></div>
        ) : (
          notifications.map((n) => (
            <div key={n._id} className={`p-4 rounded-xl border border-gray-100 bg-white flex items-center justify-between ${!n.isRead ? "bg-brand-50" : ""}`}>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{n.title}</p>
                <p className="text-sm text-gray-500">{n.message}</p>
              </div>
              <div className="flex gap-2">
                {!n.isRead && <button onClick={() => markRead(n._id)} className="text-xs text-brand-600 hover:underline">Mark read</button>}
                <button onClick={() => del(n._id)} className="text-xs text-red-600 hover:underline">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
