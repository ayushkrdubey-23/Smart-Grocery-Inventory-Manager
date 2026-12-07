import { useState, useEffect } from "react";
import { AlertCircle, ShoppingCart } from "lucide-react";
import alertService from "../services/alertService";
import shoppingService from "../services/shoppingService";
import { toast } from "react-hot-toast";

export default function LowStockAlerts() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    alertService.lowStock(householdId).then((res) => { setItems(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, [householdId]);

  const addToList = async (item) => {
    try {
      await shoppingService.create({
        name: "Low Stock Restock",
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
        <h1 className="text-2xl font-bold text-gray-900">Low Stock Alerts</h1>
        <p className="text-gray-500">Products at or below minimum stock</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr><th className="px-4 py-3 text-left text-gray-600">Product</th><th className="px-4 py-3 text-left text-gray-600">Category</th><th className="px-4 py-3 text-left text-gray-600">Current</th><th className="px-4 py-3 text-left text-gray-600">Min Stock</th><th className="px-4 py-3 text-left text-gray-600">Suggested</th><th className="px-4 py-3 text-left text-gray-600">Action</th></tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr><td colSpan="6" className="px-4 py-8 text-center text-green-700 font-medium">All products are stocked.</td></tr>
            ) : (
              items.map((i) => (
                <tr key={i._id} className="border-b last:border-0">
                  <td className="px-4 py-3 font-medium">{i.name}</td>
                  <td className="px-4 py-3">{i.category}</td>
                  <td className="px-4 py-3">{i.quantity} {i.unit}</td>
                  <td className="px-4 py-3">{i.minStock} {i.unit}</td>
                  <td className="px-4 py-3">{Math.max(0, (i.targetStock || i.minStock * 2) - i.quantity)} {i.unit}</td>
                  <td className="px-4 py-3"><button onClick={() => addToList(i)} className="text-brand-600 text-sm hover:underline">Add to List</button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
