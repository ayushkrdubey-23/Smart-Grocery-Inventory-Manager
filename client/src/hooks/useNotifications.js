import { useState, useEffect } from "react";
import notificationService from "../services/notificationService";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await notificationService.list();
      setNotifications(res.data.data);
      const count = await notificationService.unreadCount();
      setUnreadCount(count.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, []);

  const markRead = async (id) => {
    await notificationService.markRead(id);
    await fetch();
  };

  return { notifications, unreadCount, loading, markRead, refetch: fetch };
}
