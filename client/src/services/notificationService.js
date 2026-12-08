import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  list: async (params = {}) => {
    if (useLocal()) {
      return { data: { data: [] } };
    }
    const res = await api.get("/notifications", { params });
    return res;
  },
  markRead: async (id) => {
    if (useLocal()) return { data: { data: null } };
    const res = await api.patch(`/notifications/${id}/read`);
    return res;
  },
  markAllRead: async () => {
    if (useLocal()) return { data: { data: null } };
    const res = await api.patch("/notifications/read-all");
    return res;
  },
  delete: async (id) => {
    if (useLocal()) return { data: { data: null } };
    const res = await api.delete(`/notifications/${id}`);
    return res;
  },
  unreadCount: async () => {
    if (useLocal()) return { data: { data: 0 } };
    const res = await api.get("/notifications?unreadOnly=true");
    return res;
  },
};
