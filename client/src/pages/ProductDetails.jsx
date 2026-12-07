import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Package, Clock, Tag } from "lucide-react";
import groceryService from "../services/groceryService";
import inventoryService from "../services/inventoryService";
import { toast } from "react-hot-toast";
import formatCurrency from "../utils/formatCurrency";
import formatDate from "../utils/formatDate";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    Promise.all([
      groceryService.get(id, householdId),
      inventoryService.history(id, householdId),
    ]).then(([r1, r2]) => { setItem(r1.data.data); setHistory(r2.data.data); setLoading(false); }).catch(() => { toast.error("Not found"); navigate("/inventory"); });
  }, [id]);

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;
  if (!item) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <button onClick={() => navigate("/inventory")} className="text-gray-600 hover:text-brand-600 flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Back</button>
        <h1 className="text-2xl font-bold text-gray-900">{item.name}</h1>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-gray-100 h-64 rounded-xl flex items-center justify-center mb-4">
            <Package className="w-16 h-16 text-gray-400" />
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.quantity <= item.minStock ? "bg-red-100 text-red-700" : "bg-brand-100 text-brand-700"}`}>
            {item.quantity <= item.minStock ? "Low Stock" : "In Stock"}
          </span>
        </div>
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500">Category</p>
              <p className="font-medium">{item.category}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500">Quantity</p>
              <p className="font-medium">{item.quantity} {item.unit}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500">Min Stock</p>
              <p className="font-medium">{item.minStock} {item.unit}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500">Price</p>
              <p className="font-medium">{formatCurrency(item.purchasePrice)}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500">Expiry Date</p>
              <p className="font-medium">{formatDate(item.expiryDate)}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500">Barcode</p>
              <p className="font-medium text-sm">{item.barcode || "-"}</p>
            </div>
          </div>
          {item.description && (
            <div className="bg-white p-4 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500">Description</p>
              <p className="text-gray-700">{item.description}</p>
            </div>
          )}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Clock className="w-4 h-4" /> Stock History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr><th className="px-4 py-2 text-left text-gray-600">Date</th><th className="px-4 py-2 text-left text-gray-600">Type</th><th className="px-4 py-2 text-left text-gray-600">Previous</th><th className="px-4 py-2 text-left text-gray-600">New</th><th className="px-4 py-2 text-left text-gray-600">Change</th><th className="px-4 py-2 text-left text-gray-600">Reason</th></tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="px-4 py-2">{formatDate(h.createdAt)}</td>
                  <td className="px-4 py-2 capitalize">{h.changeType}</td>
                  <td className="px-4 py-2">{h.previousQuantity}</td>
                  <td className="px-4 py-2">{h.newQuantity}</td>
                  <td className="px-4 py-2">{h.changeAmount > 0 ? "+" : ""}{h.changeAmount}</td>
                  <td className="px-4 py-2 text-gray-500">{h.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
