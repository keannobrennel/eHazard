"use client";

import { useEffect, useState } from "react";

const STATUS_OPTIONS = ["RECEIVED", "UNDER_REVIEW", "RESOLVED", "REJECTED"];

export default function DashboardPage() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch("/api/reports")
      .then((res) => res.json())
      .then(setReports);
  }, []);

  async function updateStatus(id, status) {
    const statusNote = prompt("Add a note for the reporter (optional):") || "";
    const res = await fetch(`/api/reports/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, statusNote }),
    });
    if (res.ok) {
      const updated = await res.json();
      setReports((prev) => prev.map((r) => (r.id === id ? updated : r)));
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-6 text-2xl font-bold text-blue-700">Responder Dashboard</h1>
      <div className="flex flex-col gap-4">
        {reports.map((r) => (
          <div key={r.id} className="rounded border p-4">
            <h2 className="font-semibold">{r.title}</h2>
            <p className="text-sm text-slate-600">{r.description}</p>
            <p className="text-xs text-slate-400">{r.address}</p>
            <p className="mt-2 text-sm">
              Status: <span className="font-medium">{r.status}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => updateStatus(r.id, s)}
                  className="rounded border px-3 py-1 text-xs hover:bg-blue-50"
                >
                  Mark {s.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>
        ))}
        {reports.length === 0 && (
          <p className="text-sm text-slate-500">No reports yet.</p>
        )}
      </div>
    </main>
  );
}
