"use client";

import { useRef, useState } from "react";

export default function ImportExport() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<any[]>([]);
  const [successCount, setSuccessCount] = useState<number | null>(null);

  async function handleImport() {
    const file = fileRef.current?.files?.[0];
    if (!file) return alert("Select a CSV file");

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/buyers/import", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      setErrors(data.errors || []);
      setSuccessCount(null);
    } else {
      setErrors([]);
      setSuccessCount(data.count);
    }
  }

  async function handleExport() {
    window.location.href = "/api/buyers/export";
  }

  return (
    <div className="mb-6 border p-4 rounded bg-white shadow-sm">
      {/* <h2 className="text-lg font-semibold mb-2">Import / Export</h2> */}

      <div className="flex gap-4 items-center mb-2">
        <input type="file" accept=".csv" ref={fileRef} />
        <button onClick={handleImport} className="px-3 py-1 bg-blue-600 text-white rounded">
          Import CSV
        </button>
        <button onClick={handleExport} className="px-3 py-1 bg-green-600 text-white rounded">
          Export CSV
        </button>
      </div>

      {successCount !== null && (
        <p className="text-green-700">✅ Imported {successCount} buyers successfully.</p>
      )}

      {errors.length > 0 && (
        <div className="text-red-700">
          <p>⚠️ Errors found in the CSV:</p>
          <ul className="list-disc pl-5">
            {errors.map((e, idx) => (
              <li key={idx}>
                Row {e.row}: {e.error.map((err: any) => err.message).join(", ")}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
