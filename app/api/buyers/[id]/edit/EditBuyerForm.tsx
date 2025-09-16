// app/buyers/[id]/edit/EditBuyerForm.tsx (client)
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

type BuyerPayload = {
  id: string;
  fullName: string;
  phone: string;
  email?: string | null;
  city?: string | null;
  propertyType?: string | null;
  budgetMin?: number | null;
  budgetMax?: number | null;
  timeline?: string | null;
  status?: string | null;
};

export default function EditBuyerForm({ initialBuyer }: { initialBuyer: BuyerPayload }) {
  const router = useRouter();
  const [form, setForm] = useState<BuyerPayload>(initialBuyer);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onChange<K extends keyof BuyerPayload>(k: K, v: BuyerPayload[K]) {
    setForm((s) => ({ ...s, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`/api/buyers/${form.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json?.error || "Failed to save");
      }
      // navigate back to view page
      router.push(`/buyers/${form.id}`);
    } catch (err: any) {
      setError(err.message || "Error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl">
      {error && <div className="text-red-600 mb-2">{error}</div>}

      <label className="block mb-2">
        <div className="text-sm font-medium">Full Name</div>
        <input className="border p-2 w-full" value={form.fullName} onChange={(e) => onChange("fullName", e.target.value)} />
      </label>

      <label className="block mb-2">
        <div className="text-sm font-medium">Phone</div>
        <input className="border p-2 w-full" value={form.phone} onChange={(e) => onChange("phone", e.target.value)} />
      </label>

      <label className="block mb-2">
        <div className="text-sm font-medium">Email</div>
        <input className="border p-2 w-full" value={form.email ?? ""} onChange={(e) => onChange("email", e.target.value || null)} />
      </label>

      <label className="block mb-2">
        <div className="text-sm font-medium">City</div>
        <input className="border p-2 w-full" value={form.city ?? ""} onChange={(e) => onChange("city", e.target.value || null)} />
      </label>

      <label className="block mb-2">
        <div className="text-sm font-medium">Property Type</div>
        <input className="border p-2 w-full" value={form.propertyType ?? ""} onChange={(e) => onChange("propertyType", e.target.value || null)} />
      </label>

      <label className="block mb-2">
        <div className="text-sm font-medium">Budget Min</div>
        <input className="border p-2 w-full" type="number" value={form.budgetMin ?? ""} onChange={(e) => onChange("budgetMin", e.target.value ? Number(e.target.value) : null)} />
      </label>

      <label className="block mb-2">
        <div className="text-sm font-medium">Budget Max</div>
        <input className="border p-2 w-full" type="number" value={form.budgetMax ?? ""} onChange={(e) => onChange("budgetMax", e.target.value ? Number(e.target.value) : null)} />
      </label>

      <label className="block mb-2">
        <div className="text-sm font-medium">Timeline</div>
        <input className="border p-2 w-full" value={form.timeline ?? ""} onChange={(e) => onChange("timeline", e.target.value || null)} />
      </label>

      <label className="block mb-4">
        <div className="text-sm font-medium">Status</div>
        <input className="border p-2 w-full" value={form.status ?? ""} onChange={(e) => onChange("status", e.target.value || null)} />
      </label>

      <div className="flex gap-2">
        <button type="submit" disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50">
          {saving ? "Saving..." : "Save"}
        </button>
        <button type="button" onClick={() => router.back()} className="px-4 py-2 border rounded">
          Cancel
        </button>
      </div>
    </form>
  );
}
