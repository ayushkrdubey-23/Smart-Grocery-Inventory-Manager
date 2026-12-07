import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { User, LogOut, Settings, Bell } from "lucide-react";

export default function UserDropdown() {
  const { user, logout } = useAuth();
  return (
    <div className="relative">
      <button className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100">
        <User className="w-6 h-6 text-gray-400" />
        <span className="text-sm font-medium text-gray-700 hidden md:block">{user?.name}</span>
      </button>
      <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 hidden md:block">
        <Link to="/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
          <Settings className="w-4 h-4" /> Settings
        </Link>
        <div className="border-t px-4 py-2">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}
