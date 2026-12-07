import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import inventoryService from "../../services/inventoryService";
import { toast } from "react-hot-toast";

export default function QuantityControl({ item, householdId, onChange }) {
  const [loading, setLoading] = useState(false);

  const adjust = async (delta) => {
    setLoading(true);
    try {
      const next = Math.max(0, item.quantity + delta);
      await inventoryService.adjust(item._id, { quantity: next, reason: delta > 0 ? "Stock increased" : "Stock decreased" }, householdId);
      onChange?.(next);
      toast.success("Quantity updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => adjust(-1)}
        disabled={loading || item.quantity <= 0}
        className="p-1.5 rounded hover:bg-gray-100 text-gray-600 disabled:opacity-50"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="w-8 text-center font-medium">{item.quantity}</span>
      <button
        onClick={() => adjust(1)}
        disabled={loading}
        className="p-1.5 rounded hover:bg-gray-100 text-gray-600 disabled:opacity-50"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}
