import { useState, useEffect } from "react";
import { Download, Clipboard, Table } from "lucide-react";
import reportService from "../services/reportService";
import { localStorageService } from "../services/localStorageService";

export default function Reports() {
  const [active, setActive] = useState("inventory");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const REPORTS = [
    { key: "inventory", label: "Inventory Report" },
    { key: "expenses", label: "Expense Report" },
    { key: "expiry", label: "Expiry Report" },
    { key: "shopping", label: "Shopping History" },
  ];

  useEffect(() => {
    setLoading(true);
    (async () => {
      try {
        let result;
        if (active === "inventory") result = await reportService.inventory("current");
        else if (active === "expenses") result = await reportService.expenses("current");
        else if (active === "expiry") result = await reportService.expiry("current");
        else result = await reportService.shopping("current");
        setData(Array.isArray(result.data.data) ? result.data.data : []);
      } catch (e) {
        setData([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [active]);

  const columnsByReport = {
    inventory: ["name", "category", "quantity", "unit", "minStock", "purchasePrice", "expiryDate"],
    expenses: ["amount", "category", "purchaseDate"],
    expiry: ["name", "category", "quantity", "expiryDate"],
    shopping: ["name", "category", "quantity", "unit", "purchased", "estimatedPrice"],
  };

  const exportCSV = () => {
    const cols = columnsByReport[active] || Object.keys(data[0] || {});
    const rows = data.map((row) => cols.map((c) => String(row[c] ?? "")));
    const csv = [cols.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `smart-grocery-${active}-report.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const print = () => window.print();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-500">Export your saved records as CSV</p>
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
        {loading ? (
          <div className="h-64 flex items-center justify-center">Loading report data...</div>
        ) : data.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500">No {active} records found.</p>
            <p className="text-sm text-gray-400 mt-2">Add data first, then export.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    {columnsByReport[active].map((c) => (
                      <th key={c} className="px-4 py-3 font-medium">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, i) => (
                    <tr key={i} className="border-b">
                      {columnsByReport[active].map((c) => (
                        <td key={c} className="px-4 py-2">{row[c] ?? "-"}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={exportCSV} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200">
                <Download className="w-4 h-4" /> Export CSV
              </button>
              <button onClick={print} className="flex items-center gap-2 bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">
                <Clipboard className="w-4 h-4" /> Print
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
