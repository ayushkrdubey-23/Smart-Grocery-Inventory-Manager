import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function MobileNavigation({ setMobileMenuOpen }) {
  const { user } = useAuth();
  return (
    <div className="p-4 space-y-2">
      <Link to="/dashboard" className="block px-4 py-2 rounded-lg bg-brand-50 text-brand-700 font-medium" onClick={setMobileMenuOpen}>
        Dashboard
      </Link>
      <Link to="/inventory" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100" onClick={setMobileMenuOpen}>
        Inventory
      </Link>
      <Link to="/shopping-list" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100" onClick={setMobileMenuOpen}>
        Shopping List
      </Link>
      <Link to="/settings" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100" onClick={setMobileMenuOpen}>
        Settings
      </Link>
      <button
        className="w-full px-4 py-2 rounded-lg text-red-600 font-medium hover:bg-red-50"
        onClick={() => { localStorage.removeItem("token"); window.location.href = "/login"; }}
      >
        Logout
      </button>
    </div>
  );
}
