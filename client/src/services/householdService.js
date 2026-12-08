import api from "./api";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  create: async (data) => {
    if (useLocal()) {
      return { data: { data: { ...data, id: `local-${Date.now()}` } } };
    }
    const res = await api.post("/households", data);
    return res;
  },
  list: async (householdId) => {
    if (useLocal()) {
      return { data: { data: [] } };
    }
    const res = await api.get("/households", { params: { householdId } });
    return res;
  },
  get: async (id, householdId) => {
    if (useLocal()) {
      return { data: { data: null } };
    }
    const res = await api.get(`/households/${id}`, { params: { householdId } });
    return res;
  },
  members: async (id, householdId) => {
    if (useLocal()) {
      return { data: { data: [] } };
    }
    const res = await api.get(`/households/${id}/members`, { params: { householdId } });
    return res;
  },
  invite: async (id, data) => {
    if (useLocal()) {
      return { data: { data: { ...data, id: `local-${Date.now()}`, status: "pending" } } };
    }
    const res = await api.post(`/households/${id}/invitations`, data);
    return res;
  },
  accept: async (data) => {
    if (useLocal()) {
      return { data: { data: null } };
    }
    const res = await api.post("/households/invitations/accept", data);
    return res;
  },
  removeMember: async (id, userId, householdId) => {
    if (useLocal()) return { data: { data: null } };
    const res = await api.delete(`/households/${id}/members/${userId}`, { params: { householdId } });
    return res;
  },
};
