import { useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const labels = {
  "/": "Dashboard", "/dashboard": "Dashboard",
  "/inventory": "Inventory", "/shopping-list": "Shopping List",
  "/smart-restock": "Smart Restock", "/expiry": "Expiry Monitor",
  "/alerts/low-stock": "Low Stock Alerts", "/notifications": "Notifications",
  "/categories": "Categories", "/recipes": "Recipes",
  "/analytics": "Analytics", "/household": "Household",
  "/barcode-scanner": "Barcode Scanner", "/receipt-scanner": "Receipt Scanner",
  "/reports": "Reports", "/settings": "Settings",
};

export default function Breadcrumbs({ location }) {
  const path = location?.pathname || "/";
  const label = labels[path] || "Dashboard";
  return (
    <nav className="flex items-center gap-1 text-sm text-gray-500 mb-6">
      <span className="flex items-center gap-1">
        <ChevronRight size={14} /> {label}
      </span>
    </nav>
  );
}
