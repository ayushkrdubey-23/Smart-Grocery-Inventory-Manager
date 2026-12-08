import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import shoppingService from "../services/shoppingService";
import ShoppingListCard from "../components/shopping/ShoppingListCard";
import ShoppingListForm from "../components/shopping/ShoppingListForm";
import { toast } from "react-hot-toast";

export default function ShoppingList() {
  const [lists, setLists] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    shoppingService.list(householdId).then((res) => { setLists(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, [householdId]);

  const create = async (data) => {
    try {
      const res = await shoppingService.create({ ...data, householdId });
      setLists([res.data.data, ...lists]);
      setShowForm(false);
      toast.success("List created");
    } catch (e) {
      toast.error("Failed to create list");
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete list?")) return;
    try {
      await shoppingService.remove(id, householdId);
      setLists(lists.filter((l) => (l.id ?? l._id) !== id));
      toast.success("Deleted");
    } catch (e) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Shopping Lists</h1>
        <p className="text-gray-500">Organize your grocery shopping</p>
      </div>
      <div className="flex items-center justify-between">
        <button onClick={() => setShowForm(true)} className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-brand-700 flex items-center gap-2">
          <Plus className="w-4 h-4" /> Create List
        </button>
      </div>
      {loading ? (
        <div className="h-80 flex items-center justify-center">Loading...</div>
      ) : lists.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500">No shopping lists yet.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {lists.map((l) => (
            <ShoppingListCard key={l.id ?? l._id} list={l} householdId={householdId} onRemove={() => remove(l.id ?? l._id)} />
          ))}
        </div>
      )}
      {showForm && <ShoppingListForm onSubmit={create} householdId={householdId} />}
    </div>
  );
}
