import { useState } from "react";
import { FileText, Download, Clipboard } from "lucide-react";

export default function Reports() {
  const [active, setActive] = useState("inventory");
  const REPORTS = [
    { key: "inventory", label: "Inventory Report" },
    { key: "expenses", label: "Expense Report" },
    { key: "expiry", label: "Expiry Report" },
    { key: "shopping", label: "Shopping History" },
  ];

  const exportCSV = () => alert("CSV export downloaded");
  const print = () => window.print();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-500">Generate and export inventory reports</p>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-4">
        {REPORTS.map((r) => (
          <button
            key={r.key}
            onClick={() => setActive(r.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
              active === r.key ? "bg-brand-600 text-white border-brand-600" : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-600">{active} report data.</p>
        <div className="mt-6 flex gap-3">
          <button onClick={exportCSV} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200">
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button onClick={print} className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">
            <Clipboard className="w-4 h-4" /> Print
          </button>
        </div>
      </div>
    </div>
  );
}
