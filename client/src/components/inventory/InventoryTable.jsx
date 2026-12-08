import { ChevronUp, ChevronDown, Trash2, Edit3, Package } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import groceryService from "../../services/groceryService";
import inventoryService from "../../services/inventoryService";
import { toast } from "react-hot-toast";
import ConfirmDialog from "../common/ConfirmDialog";

export default function InventoryTable({ items, householdId, onRefresh }) {
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    setDeleteId(id);
  };
  const confirmDelete = async () => {
    try {
      await groceryService.remove(deleteId, householdId);
      toast.success("Item deleted");
      setDeleteId(null);
      onRefresh?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
      setDeleteId(null);
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 text-gray-600">
            <th className="px-4 py-3 font-medium">Product</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Qty</th>
            <th className="px-4 py-3 font-medium">Unit</th>
            <th className="px-4 py-3 font-medium">Expiry</th>
            <th className="px-4 py-3 font-medium">Price</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id ?? item._id} className="border-b hover:bg-gray-50 group">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-gray-400" />
                  <span className="font-medium">{item.name}</span>
                </div>
              </td>
              <td className="px-4 py-3">{item.category}</td>
              <td className="px-4 py-3">{item.quantity}</td>
              <td className="px-4 py-3">{item.unit}</td>
              <td className="px-4 py-3">{item.expiryDate ? new Date(item.expiryDate).toLocaleDateString() : "-"}</td>
              <td className="px-4 py-3">${(item.purchasePrice || 0).toFixed(2)}</td>
              <td className="px-4 py-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  item.quantity <= item.minStock ? "bg-red-100 text-red-700" : "bg-brand-100 text-brand-700"
                }`}>
                  {item.quantity <= item.minStock ? "Low Stock" : "Healthy"}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/inventory/${item.id ?? item._id}`)}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    View
                  </button>
                  <Link to={`/inventory/edit/${item.id ?? item._id}`} className="text-gray-600 hover:underline text-sm">
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id ?? item._id)}
                    className="text-red-600 hover:underline text-sm"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {items.length === 0 && (
            <tr>
              <td colSpan="8" className="px-4 py-8 text-center text-gray-500">No items found.</td>
            </tr>
          )}
        </tbody>
      </table>
      <ConfirmDialog
        isOpen={!!deleteId}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
        title="Delete Item"
        message="This will permanently remove the product."
        confirmLabel="Delete"
      />
    </div>
  );
}
