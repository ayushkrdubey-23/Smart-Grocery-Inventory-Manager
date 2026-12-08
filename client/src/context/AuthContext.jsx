import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import api from "../services/api";
import { localStorageService } from "../services/localStorageService";
import { checkBackendAvailability, isBackendAvailable } from "../services/api";

const AuthContext = createContext({
  user: null,
  token: null,
  login: async () => { throw new Error("AuthContext not initialized"); },
  register: async () => { throw new Error("AuthContext not initialized"); },
  logout: async () => {},
  loading: true,
  backendMode: null,
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorageService.getAuthToken());
  const [loading, setLoading] = useState(true);
  const [backendMode, setBackendMode] = useState(null); // null = checking, true = backend, false = local

  useEffect(() => {
    const initAuth = async () => {
      const available = await checkBackendAvailability();
      setBackendMode(available);

      if (available) {
        // Backend mode - try to restore session from API
        if (token) {
          try {
            const res = await api.get("/auth/me");
            setUser(res.data.data || res.data.user || res.data);
          } catch (e) {
            setUser(null);
            localStorageService.removeAuthToken();
            setToken(null);
          }
        }
      } else {
        // Local mode - restore from localStorage
        const localUser = localStorageService.getAuthUser();
        setUser(localUser || null);
      }

      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (data) => {
    if (isBackendAvailable() || backendMode === true) {
      try {
        const res = await api.post("/auth/login", data);
        setToken(res.data.token);
        setUser(res.data.user);
        localStorageService.setAuthToken(res.data.token);
        localStorageService.setAuthUser(res.data.user);
        localStorage.setItem("token", res.data.token);
        return res.data;
      } catch (e) {
        throw new Error(e.response?.data?.message || "Login failed");
      }
    } else {
      // Local mode - validate against local users
      const users = localStorageService.getAuthToken() ? [] : [];
      const storedUsers = JSON.parse(localStorage.getItem("sg_local_users") || "[]");
      const foundUser = storedUsers.find(
        (u) => u.email === data.email && u.password === data.password
      );
      if (!foundUser) throw new Error("Invalid credentials");
      const { password, ...userWithoutPassword } = foundUser;
      setToken(foundUser.id);
      setUser(userWithoutPassword);
      localStorageService.setAuthToken(foundUser.id);
      localStorageService.setAuthUser(userWithoutPassword);
      localStorage.setItem("token", foundUser.id);
      toast.success("Logged in (local mode)");
      return { data: { token: foundUser.id, user: userWithoutPassword } };
    }
  };

  const register = async (data) => {
    if (isBackendAvailable() || backendMode === true) {
      try {
        const res = await api.post("/auth/register", data);
        setToken(res.data.token);
        setUser(res.data.user);
        localStorageService.setAuthToken(res.data.token);
        localStorageService.setAuthUser(res.data.user);
        localStorage.setItem("token", res.data.token);
        return res.data;
      } catch (e) {
        throw new Error(e.response?.data?.message || "Registration failed");
      }
    } else {
      // Local mode - store user locally
      const storedUsers = JSON.parse(localStorage.getItem("sg_local_users") || "[]");
      if (storedUsers.some((u) => u.email === data.email)) {
        throw new Error("Email already registered");
      }
      const newUser = {
        id: `local-${Date.now()}`,
        name: data.name,
        email: data.email,
        password: data.password,
        role: "member",
        householdId: null,
        createdAt: new Date().toISOString(),
      };
      storedUsers.push(newUser);
      localStorage.setItem("sg_local_users", JSON.stringify(storedUsers));

      const { password, ...userWithoutPassword } = newUser;
      setToken(newUser.id);
      setUser(userWithoutPassword);
      localStorageService.setAuthToken(newUser.id);
      localStorageService.setAuthUser(userWithoutPassword);
      localStorage.setItem("token", newUser.id);
      toast.success("Registered (local mode)");
      return { data: { token: newUser.id, user: userWithoutPassword } };
    }
  };

  const logout = async () => {
    if (isBackendAvailable() || backendMode === true) {
      try {
        await api.post("/auth/logout");
      } catch (e) {
        // Ignore logout errors
      }
    }
    setToken(null);
    setUser(null);
    localStorageService.removeAuthToken();
    localStorageService.removeAuthUser();
    localStorage.removeItem("token");
    // Local users are intentionally preserved so accounts remain usable after logout.
    toast.success("Logged out");
  };

  const value = { user, token, login, register, logout, loading, backendMode };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;
