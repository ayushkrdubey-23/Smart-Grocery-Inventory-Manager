import { useState, useEffect } from "react";
import { Plus, Trash2, Edit3 } from "lucide-react";
import expenseService from "../services/expenseService";
import { toast } from "react-hot-toast";
import formatCurrency from "../utils/formatCurrency";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ amount: "", category: "", purchaseDate: new Date().toISOString().split("T")[0], notes: "" });
  const householdId = "current";

  useEffect(() => {
    expenseService.list(householdId).then((res) => { setExpenses(res.data.data || []); setLoading(false); }).catch(() => setLoading(false));
  }, [householdId]);

  const total = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const monthly = expenses.filter((e) => {
    const d = new Date(e.purchaseDate);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).reduce((s, e) => s + (Number(e.amount) || 0), 0);

  const create = async (e) => {
    e.preventDefault();
    try {
      const res = await expenseService.create({ ...form, householdId, createdBy: "current-user" });
      setExpenses([res.data.data, ...expenses]);
      setShowForm(false);
      setForm({ amount: "", category: "", purchaseDate: new Date().toISOString().split("T")[0], notes: "" });
      toast.success("Expense recorded");
    } catch (err) {
      toast.error(err.message || "Failed to record expense");
    }
  };

  const update = async (e) => {
    e.preventDefault();
    if (!editing) return;
    try {
      await expenseService.update(editing, { ...form, householdId }, householdId);
      setExpenses(expenses.map((e) => (e.id === editing ? { ...e, ...form } : e)));
      setEditing(null);
      setShowForm(false);
      setForm({ amount: "", category: "", purchaseDate: new Date().toISOString().split("T")[0], notes: "" });
      toast.success("Expense updated");
    } catch (err) {
      toast.error(err.message || "Update failed");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    try {
      await expenseService.remove(id, householdId);
      setExpenses(expenses.filter((e) => e.id !== id));
      toast.success("Expense deleted");
    } catch (err) {
      toast.error(err.message || "Delete failed");
    }
  };

  const startEdit = (e) => {
    const item = expenses.find((x) => x.id === e);
    setEditing(e);
    setForm({ amount: item.amount || "", category: item.category || "", purchaseDate: item.purchaseDate ? new Date(item.purchaseDate).toISOString().split("T")[0] : "", notes: item.notes || "" });
    setShowForm(true);
  };

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Expense Tracking</h1>
        <p className="text-gray-500">Record and review your grocery expenses</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase font-semibold">Total Spent</p>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(total)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase font-semibold">This Month</p>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(monthly)}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase font-semibold">Records</p>
          <p className="text-2xl font-bold text-gray-900">{expenses.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase font-semibold">Categories</p>
          <p className="text-2xl font-bold text-gray-900">{new Set(expenses.map((e) => e.category)).size}</p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <button onClick={() => { setEditing(null); setForm({ amount: "", category: "", purchaseDate: new Date().toISOString().split("T")[0], notes: "" }); setShowForm(true); }} className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-brand-700 flex items-center gap-2">
          <Plus className="w-4 h-4" /> Record Expense
        </button>
      </div>
      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
          <form onSubmit={editing ? update : create}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="col-span-1 sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="e.g. Dairy, Produce" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0.00" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={form.purchaseDate} onChange={(e) => setForm({ ...form, purchaseDate: e.target.value })} />
              </div>
            </div>
            <div className="col-span-1 sm:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <input className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Optional notes" />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-brand-700">{editing ? "Save Changes" : "Record Expense"}</button>
              <button type="button" onClick={() => { setEditing(null); setShowForm(false); setForm({ amount: "", category: "", purchaseDate: new Date().toISOString().split("T")[0], notes: "" }); }} className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">Cancel</button>
            </div>
          </form>
        </div>
      )}
      {expenses.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-16 text-center">
          <p className="text-gray-500 mb-6">No expenses recorded yet.</p>
          <p className="text-sm text-gray-400">Record your first grocery expense to see tracking and analytics.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Notes</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...expenses].sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate)).map((e) => (
                <tr key={e.id ?? e._id} className="border-b hover:bg-gray-50 group">
                  <td className="px-4 py-3">{e.purchaseDate ? new Date(e.purchaseDate).toLocaleDateString() : "-"}</td>
                  <td className="px-4 py-3">{e.category}</td>
                  <td className="px-4 py-3 font-medium">{formatCurrency(e.amount)}</td>
                  <td className="px-4 py-3 text-gray-500">{e.notes || "-"}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => startEdit(e.id ?? e._id)} className="text-blue-600 hover:underline text-sm">Edit</button>
                      <button onClick={() => remove(e.id ?? e._id)} className="text-red-600 hover:underline text-sm">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
