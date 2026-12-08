import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import GroceryForm from "../components/inventory/GroceryForm";
import { toast } from "react-hot-toast";

export default function AddGrocery() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const householdId = "current";

  const handleSave = () => {
    setSubmitting(true);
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
        <GroceryForm
          onSuccess={() => {
            setSubmitting(false);
            toast.success("Product added");
            navigate("/inventory");
          }}
          householdId={householdId}
        />
      </div>
    </div>
  );
}
