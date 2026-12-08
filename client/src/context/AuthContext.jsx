import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import authService from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    authService
      .getMe()
      .then((res) => setUser(res.data.data || res.data.user || res.data))
      .catch(() => {
        setUser(null);
        localStorage.removeItem("token");
        setToken(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const login = async (data) => {
    const res = await authService.login(data);
    setToken(res.data.token);
    setUser(res.data.user);
    localStorage.setItem("token", res.data.token);
    return res.data;
  };

  const register = async (data) => {
    const res = await authService.register(data);
    setToken(res.data.token);
    setUser(res.data.user);
    localStorage.setItem("token", res.data.token);
    return res.data;
  };

  const logout = async () => {
    await authService.logout().catch(() => {});
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    toast.success("Logged out");
  };

  const value = { user, token, login, register, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;
