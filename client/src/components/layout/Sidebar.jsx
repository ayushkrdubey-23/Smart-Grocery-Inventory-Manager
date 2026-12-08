import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  Layout, Package, ShoppingCart, Clock, Bell, Store, FileText, User, Cog,
  AlertCircle, Landmark, BarChart, Barcode, LogOut, DollarSign,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const NAV = [
  { path: "/dashboard", label: "Dashboard", icon: Layout },
  { path: "/inventory", label: "Inventory", icon: Package },
  { path: "/shopping-list", label: "Shopping List", icon: ShoppingCart },
  { path: "/expenses", label: "Expenses", icon: DollarSign },
  { path: "/smart-restock", label: "Smart Restock", icon: Clock },
  { path: "/expiry", label: "Expiry Monitor", icon: AlertCircle },
  { path: "/alerts/low-stock", label: "Low Stock", icon: AlertCircle },
  { path: "/notifications", label: "Notifications", icon: Bell },
  { path: "/categories", label: "Categories", icon: Store },
  { path: "/recipes", label: "Recipes", icon: FileText },
  { path: "/analytics", label: "Analytics", icon: BarChart },
  { path: "/household", label: "Household", icon: Landmark },
  { path: "/barcode-scanner", label: "Barcode Scanner", icon: Barcode },
  { path: "/receipt-scanner", label: "Receipt Scanner", icon: FileText },
  { path: "/reports", label: "Reports", icon: FileText },
  { path: "/settings", label: "Settings", icon: Cog },
];

export default function Sidebar({ setSidebarOpen }) {
  const { user } = useAuth();
  const location = useLocation();
  const { toggleTheme } = useTheme();

  return (
    <div className="flex flex-col h-full p-4">
      <div className="mb-8 flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
        <span className="font-bold text-xl text-gray-900">SmartGrocery</span>
      </div>
      <nav className="space-y-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path || location.pathname.startsWith(item.path + "/");
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                active ? "bg-brand-50 text-brand-600" : "text-gray-600 hover:bg-gray-50"
              }`}
              onClick={() => setSidebarOpen(false)}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-6 border-t">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
        >
          <Cog className="w-5 h-5" />
          Toggle Theme
        </button>
        <Link
          to="/settings"
          className="mt-2 flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50"
          onClick={() => setSidebarOpen(false)}
        >
          <User className="w-5 h-5" />
          Profile & Settings
        </Link>
        <button
          className="mt-2 flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}
