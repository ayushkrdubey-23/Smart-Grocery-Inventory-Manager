import { CheckCircle2, Trash2, Plus, Minus } from "lucide-react";
import { useState } from "react";
import shoppingService from "../../services/shoppingService";

export default function ShoppingListItem({ item, listId, householdId, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [qty, setQty] = useState(item.quantity);

  const toggle = async () => {
    try {
      await shoppingService.patchItem(listId, item._id, { purchased: !item.purchased }, householdId);
      onUpdate?.();
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  const remove = async () => {
    if (!confirm("Remove item?")) return;
    try {
      await shoppingService.deleteItem(listId, item._id, householdId);
      onUpdate?.();
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div className={`flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-100 ${item.purchased ? "opacity-60" : ""}`}>
      <input type="checkbox" checked={item.purchased} onChange={toggle} className="rounded text-brand-600" />
      <div className="flex-1 min-w-0">
        <p className={`text-sm ${item.purchased ? "line-through text-gray-400" : "text-gray-700 font-medium"}`}>{item.name}</p>
        <p className="text-xs text-gray-500">{item.category} · {item.quantity} {item.unit}</p>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={remove} className="p-1 text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
      </div>
    </div>
  );
}
