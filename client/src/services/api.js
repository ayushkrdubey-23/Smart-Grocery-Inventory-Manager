import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 5000,
});

let backendAvailable = null;
let backendCheckPromise = null;

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("sg_local_auth_token") || localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => {
    backendAvailable = true;
    return res;
  },
  (err) => {
    if (!err.response) {
      // Network error - backend is down
      backendAvailable = false;
    } else if (err.response.status === 401) {
      localStorage.removeItem("sg_local_auth_token");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export const checkBackendAvailability = async () => {
  if (backendCheckPromise) return backendCheckPromise;
  backendCheckPromise = (async () => {
    try {
      const res = await axios.get(`${API_URL.replace("/api", "")}/api/health`, { timeout: 3000 });
      // Backend is only considered available if it can actually serve data (database connected).
      backendAvailable = res.data?.database !== "disconnected";
    } catch (e) {
      backendAvailable = false;
    }
    backendCheckPromise = null;
    return backendAvailable;
  })();
  return backendCheckPromise;
};

export const isBackendAvailable = () => backendAvailable;

export default api;
