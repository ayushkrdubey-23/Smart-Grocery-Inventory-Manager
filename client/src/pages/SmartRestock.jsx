import { useState, useEffect } from "react";
import { AlertCircle, ShoppingCart } from "lucide-react";
import alertService from "../services/alertService";
import shoppingService from "../services/shoppingService";
import { toast } from "react-hot-toast";

export default function SmartRestock() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    alertService.lowStock(householdId).then((res) => { setItems(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, [householdId]);

  const addToList = async (item) => {
    try {
      await shoppingService.create({
        name: "Smart Restock",
        householdId,
        items: [{ name: item.name, category: item.category, quantity: Math.max(0, (item.targetStock || item.minStock * 2) - item.quantity), unit: item.unit, source: "low-stock", estimatedPrice: item.purchasePrice || 0 }],
        status: "active",
        estimatedTotal: 0,
      });
      toast.success("Added to shopping list");
    } catch (e) {
      toast.error("Failed");
    }
  };

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Smart Restock</h1>
        <p className="text-gray-500">Generate shopping list from low-stock items</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.length === 0 ? (
          <div className="col-span-full text-center py-20 text-gray-500"><AlertCircle className="mx-auto mb-2" size={32} /><p>No low-stock items.</p></div>
        ) : (
          items.map((i) => (
            <div key={i._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-500" />
                  <h3 className="font-semibold text-gray-900">{i.name}</h3>
                </div>
                <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">Low Stock</span>
              </div>
              <p className="text-sm text-gray-500 mb-3">{i.quantity} / min {i.minStock} {i.unit}</p>
              <button onClick={() => addToList(i)} className="w-full bg-brand-600 text-white py-2 rounded-lg text-sm hover:bg-brand-700">
                Add to Shopping List
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
