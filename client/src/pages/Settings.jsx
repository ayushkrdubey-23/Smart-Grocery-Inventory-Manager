import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Palette, LogOut, Download, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { localStorageService } from "../services/localStorageService";
import { isBackendAvailable, checkBackendAvailability } from "../services/api";
import Button from "../components/common/Button";

const CURRENCIES = ["USD", "EUR", "GBP", "INR"];

export default function Settings() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [storageMode, setStorageMode] = useState("checking");
  const [currency, setCurrency] = useState(localStorage.getItem("sg_currency") || "USD");
  const [dataStats, setDataStats] = useState({ groceries: 0, expenses: 0, lists: 0, categories: 0 });
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    const load = async () => {
      const available = await checkBackendAvailability();
      setStorageMode(available ? "backend" : "local");
      setDataStats({
        groceries: localStorageService.getGroceries().length,
        expenses: localStorageService.getExpenses().length,
        lists: localStorageService.getShoppingLists().length,
        categories: localStorageService.getCategories().length,
      });
    };
    load();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const exportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      mode: storageMode,
      groceries: localStorageService.getGroceries(),
      expenses: localStorageService.getExpenses(),
      shoppingLists: localStorageService.getShoppingLists(),
      categories: localStorageService.getCategories(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `smart-grocery-export-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = async () => {
    if (!window.confirm("WARNING: This will permanently delete all your local data (groceries, inventory, shopping lists, expenses, categories). This cannot be undone. Continue?")) return;
    setConfirmClear(true);
    try {
      localStorageService.clearAll();
      localStorage.removeItem("sg_currency");
      localStorage.removeItem("theme");
      await logout();
      setDataStats({ groceries: 0, expenses: 0, lists: 0, categories: 0 });
      setConfirmClear(false);
      toast.success("All local data cleared");
    } catch (e) {
      setConfirmClear(false);
      toast.error("Failed to clear data");
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500">Manage your account, data storage, and preferences</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Account</h3>
            <p className="text-sm text-gray-500">{user?.name || "User"} ({user?.email || "local account"})</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </div>
        </div>
        <hr className="border-gray-100" />

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Data Storage</h3>
            <p className="text-sm text-gray-500">
              {storageMode === "backend" ? "Connected to backend (MongoDB)" : "Local-first mode (browser storage)"}
            </p>
          </div>
          <span className={`px-2.5 py-1 rounded text-xs font-medium ${storageMode === "backend" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
            {storageMode === "checking" ? "Checking…" : storageMode}
          </span>
        </div>
        <hr className="border-gray-100" />

        <div className="grid gap-4 md:grid-cols-4">
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-xs text-gray-500 uppercase font-semibold">Grocery Items</p>
            <p className="font-bold text-gray-900">{dataStats.groceries}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-xs text-gray-500 uppercase font-semibold">Expenses</p>
            <p className="font-bold text-gray-900">{dataStats.expenses}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-xs text-gray-500 uppercase font-semibold">Shopping Lists</p>
            <p className="font-bold text-gray-900">{dataStats.lists}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-xs text-gray-500 uppercase font-semibold">Categories</p>
            <p className="font-bold text-gray-900">{dataStats.categories}</p>
          </div>
        </div>
        <hr className="border-gray-100" />

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Currency</h3>
            <p className="text-sm text-gray-500">Used for displaying amounts</p>
          </div>
          <select
            value={currency}
            onChange={(e) => { setCurrency(e.target.value); localStorage.setItem("sg_currency", e.target.value); }}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <hr className="border-gray-100" />

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Theme</h3>
            <p className="text-sm text-gray-500">Light or dark mode</p>
          </div>
          <button onClick={toggleTheme} className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm">
            Switch to {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>
        <hr className="border-gray-100" />

        <div className="space-y-3">
          <button onClick={exportData} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm">
            <Download className="w-4 h-4" /> Export Data (JSON)
          </button>
          {confirmClear ? (
            <button onClick={handleClear} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-red-500 text-white text-sm">
              <Trash2 className="w-4 h-4" /> Clear All Local Data
            </button>
          ) : (
            <button
              onClick={() => setConfirmClear(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-sm"
            >
              <Trash2 className="w-4 h-4" /> Clear All Local Data
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
