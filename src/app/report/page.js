"use client";

import { useState } from "react";

export default function ReportPage() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    address: "",
  });
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setStatus("submitted");
      setForm({ title: "", description: "", address: "" });
    } else {
      const data = await res.json();
      setStatus(`error: ${data.error}`);
    }
  }

  return (
    <main className="mx-auto max-w-lg px-6 py-16">
      <h1 className="mb-6 text-2xl font-bold text-blue-700">Report a Hazard</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          className="rounded border px-3 py-2"
          placeholder="Title (e.g. Cracked retaining wall)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          className="rounded border px-3 py-2"
          placeholder="Describe what you observed"
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <input
          className="rounded border px-3 py-2"
          placeholder="Address / landmark"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white"
        >
          Submit Report
        </button>
      </form>
      {status && <p className="mt-4 text-sm">{status}</p>}
    </main>
  );
}
