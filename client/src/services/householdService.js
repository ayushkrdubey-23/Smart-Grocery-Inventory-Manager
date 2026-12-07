import api from "./api";

export default {
  create: (data) => api.post("/households", data),
  list: (householdId) => api.get("/households", { params: { householdId } }),
  get: (id, householdId) => api.get(`/households/${id}`, { params: { householdId } }),
  members: (id, householdId) => api.get(`/households/${id}/members`, { params: { householdId } }),
  invite: (id, data) => api.post(`/households/${id}/invitations`, data),
  accept: (data) => api.post("/households/invitations/accept", data),
  removeMember: (id, userId, householdId) => api.delete(`/households/${id}/members/${userId}`, { params: { householdId } }),
};
