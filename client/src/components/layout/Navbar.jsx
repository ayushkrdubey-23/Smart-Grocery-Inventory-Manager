import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Search, Menu, ShoppingCart, Bell, UserCircle } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useState, useEffect } from "react";
import { isBackendAvailable, checkBackendAvailability } from "../../services/api";

export default function Navbar({ sidebarOpen, setSidebarOpen }) {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const isAuth = location.pathname.startsWith("/login") || location.pathname.startsWith("/register");
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    const load = async () => {
      const available = await checkBackendAvailability();
      setStatus(available ? "backend" : "local");
    };
    load();
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          <button className="md:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu className="w-6 h-6" />
          </button>
          {!isAuth && (
            <div className="hidden md:flex items-center gap-1">
              <Link to="/dashboard" className="flex items-center gap-2 font-bold text-brand-600">
                <div className="w-6 h-6 bg-brand-600 rounded flex items-center justify-center text-white text-xs">S</div>
                <span>SmartGrocery</span>
              </Link>
            </div>
          )}
        </div>

        <div className="hidden md:flex-1 md:flex md:justify-center max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search inventory..."
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!isAuth && (
            <button
              className="relative p-2 text-gray-600 hover:text-brand-600"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
          )}
          <Link to="/shopping-list" className="relative p-2 text-gray-600 hover:text-brand-600">
            <ShoppingCart className="w-5 h-5" />
          </Link>
          <span className={`px-2.5 py-1 rounded text-xs font-medium border ${status === "backend" ? "border-green-200 bg-green-50 text-green-700" : "border-gray-200 bg-gray-50 text-gray-600"}`} title="Storage status">
            {status === "checking" ? "…" : status === "backend" ? "Connected" : "Local"}
          </span>
          {user ? (
            <div className="relative">
              <button className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100">
                <UserCircle className="w-6 h-6 text-gray-400" />
                <span className="text-sm font-medium hidden md:block">{user.name}</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}

function Moon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
  );
}
function Sun() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
  );
}
