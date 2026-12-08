import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import groceryService from "../services/groceryService";
import InventoryTable from "../components/inventory/InventoryTable";
import GroceryFilters from "../components/inventory/GroceryFilters";
import { toast } from "react-hot-toast";

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const householdId = "current";

  useEffect(() => {
    load();
  }, [filters]);

  const load = async () => {
    setLoading(true);
    try {
      const res = await groceryService.list(householdId, filters);
      const fetched = res.data.data?.items ?? res.data.data ?? [];
      setItems(fetched);
      setCategories([...new Set(fetched.map((i) => i.category))]);
    } catch (e) {
      toast.error("Failed to load inventory");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => navigate("/inventory/add");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Grocery Inventory</h1>
        <p className="text-gray-500">Track and manage your products</p>
      </div>
      <div className="flex items-center justify-between">
        <GroceryFilters categories={categories} onChange={setFilters} />
        <button onClick={handleAdd} className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-brand-700 flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Grocery
        </button>
      </div>
      {loading ? (
        <div className="h-96 flex items-center justify-center"><div className="animate-pulse h-8 w-32 bg-gray-200 rounded" /></div>
      ) : (
        <InventoryTable items={items} householdId={householdId} onRefresh={load} />
      )}
    </div>
  );
}
