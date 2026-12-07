import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Lock, Bell, Palette, LogOut } from "lucide-react";
import Button from "../components/common/Button";

export default function Settings() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const navigate = useNavigate();

  const sections = [
    { label: "Profile", icon: User, to: "/settings" },
    { label: "Password", icon: Lock },
    { label: "Notifications", icon: Bell },
    { label: "Theme", icon: Palette },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {sections.map((s) => (
          <button key={s.label} className="p-4 rounded-xl border border-gray-200 flex flex-col items-center gap-2 hover:bg-gray-50 transition text-sm font-medium text-gray-600">
            <s.icon className="w-5 h-5" />
            {s.label}
          </button>
        ))}
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Theme</h3>
            <p className="text-sm text-gray-500">Light or dark mode</p>
          </div>
          <button onClick={() => { setTheme(theme === "light" ? "dark" : "light"); document.documentElement.setAttribute("data-theme", theme === "light" ? "dark" : "light"); localStorage.setItem("theme", theme === "light" ? "dark" : "light"); }} className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm">Toggle Theme</button>
        </div>
        <hr className="border-gray-100" />
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Currency</h3>
            <p className="text-sm text-gray-500">USD</p>
          </div>
          <select className="px-3 py-2 border border-gray-300 rounded-lg"> <option>USD</option> <option>EUR</option> <option>GBP</option> </select>
        </div>
        <hr className="border-gray-100" />
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Notifications</h3>
            <p className="text-sm text-gray-500">Low stock & expiry alerts</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">On</Button>
            <Button variant="outline" size="sm">Off</Button>
          </div>
        </div>
        <hr className="border-gray-100" />
        <Link to="/login" onClick={() => { localStorage.removeItem("token"); }} className="w-full py-3 rounded-lg border border-red-200 text-red-600 font-medium text-center hover:bg-red-50 flex items-center justify-center gap-2">
          <LogOut className="w-4 h-4" /> Logout
        </Link>
      </div>
    </div>
  );
}
