import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import GroceryForm from "../components/inventory/GroceryForm";
import { toast } from "react-hot-toast";

export default function AddGrocery() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const householdId = "current";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    data.householdId = householdId;
    try {
      const res = await fetch("/api/grocery", {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Product added");
      navigate("/inventory");
    } catch (e) {
      toast.error("Add failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <button onClick={() => navigate("/inventory")} className="text-gray-600 hover:text-brand-600 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Add Grocery</h1>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSubmit}>
          <GroceryForm onSuccess={() => navigate("/inventory")} householdId={householdId} />
        </form>
      </div>
    </div>
  );
}
