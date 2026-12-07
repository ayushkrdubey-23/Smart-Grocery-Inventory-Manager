import { useState } from "react";
import { FileText, Receipt, AlertTriangle } from "lucide-react";

export default function ReceiptScanner() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) return alert("Image only");
    if (f.size > 5 * 1024 * 1024) return alert("Max 5MB");
    setFile(f);
  };

  const scan = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("receipt", file);
    try {
      const res = await fetch("/api/receipts/scan", {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });
      const data = await res.json();
      setResult(data.data || data);
    } catch (e) {
      alert("Scan failed");
    }
  };

  const confirm = async () => {
    try {
      const res = await fetch("/api/receipts/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: JSON.stringify({ products: result?.products || [] }),
      });
      if (res.ok) {
        alert("Verified items saved");
        setResult(null);
      }
    } catch (e) {
      alert("Confirm failed");
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Receipt Scanner</h1>
        <p className="text-gray-500">Upload receipt image and verify extracted items</p>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-center mb-6">
          <Receipt className="w-12 h-12 text-gray-400" />
        </div>
        <label className="block w-full p-8 border-2 border-dashed border-gray-300 rounded-xl text-center hover:border-brand-500 transition cursor-pointer">
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          {file ? <p className="text-brand-600 font-medium">{file.name}</p> : <p className="text-gray-500">Upload receipt image</p>}
        </label>
        <button onClick={scan} disabled={!file} className="w-full bg-brand-600 text-white py-3 rounded-lg font-medium disabled:opacity-60 hover:bg-brand-700 mb-4">
          Scan Receipt
        </button>
        {result && (
          <div className="space-y-3">
            <p className="font-semibold text-gray-900">Extracted Items (verify before saving)</p>
            {(result.products || []).map((p, i) => (
              <div key={i} className="flex items-center gap-3 border-b pb-3">
                <input type="checkbox" defaultChecked />
                <input className="w-24 border px-2 py-1" defaultValue={p.name || ""} />
                <input type="number" className="w-20 border px-2 py-1" defaultValue={p.price || ""} />
              </div>
            ))}
            <button onClick={confirm} className="bg-green-600 text-white py-2 rounded-lg font-medium w-full hover:bg-green-700">Save Verified Items</button>
          </div>
        )}
      </div>
      <p className="text-xs text-gray-400 text-center"><AlertTriangle className="w-3 h-3 mr-1 inline" /> OCR results must be verified before saving.</p>
    </div>
  );
}
