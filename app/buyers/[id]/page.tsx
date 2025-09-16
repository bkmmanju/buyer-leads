"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface BuyerHistory {
  id: string;
  changedAt: string;
  diff: Record<string, { old: any; new: any }>;
  changedByUser?: { id: string; name?: string };
}

interface Buyer {
  id: string;
  fullName: string;
  email?: string;
  phone: string;
  city: string;
  propertyType: string;
  bhk?: string;
  purpose: string;
  budgetMin?: number | null;
  budgetMax?: number | null;
  timeline: string;
  source: string;
  notes?: string;
  tags?: string[];
  status: string;
  updatedAt: string;
  buyerHistory?: BuyerHistory[];
}

export default function BuyerDetailPage({ params }: { params: { id: string } }) {
  const [buyer, setBuyer] = useState<Buyer | null>(null);
  const [form, setForm] = useState<any>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function fetchBuyer() {
      const res = await fetch(`/api/buyers/${params.id}`);
      if (!res.ok) {
        setError("Buyer not found");
        return;
      }

      const data = await res.json();

      // Ensure buyerHistory is always defined
      if (!data.buyerHistory) {
        data.buyerHistory = [];
      }

      setBuyer(data);
      setForm({
        fullName: data.fullName,
        email: data.email || "",
        phone: data.phone,
        city: data.city,
        propertyType: data.propertyType,
        bhk: data.bhk || "",
        purpose: data.purpose,
        budgetMin: data.budgetMin ?? "",
        budgetMax: data.budgetMax ?? "",
        timeline: data.timeline,
        source: data.source,
        notes: data.notes || "",
        tags: data.tags || [],
        status: data.status,
        updatedAt: data.updatedAt,
      });
    }

    fetchBuyer();
  }, [params.id]);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!buyer) return <p>Loading...</p>;

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;

    // Convert to number if it's a numeric input
    if (name === "budgetMin" || name === "budgetMax") {
      setForm((prev: any) => ({ ...prev, [name]: value === "" ? "" : Number(value) }));
    } else {
      setForm((prev: any) => ({ ...prev, [name]: value }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/buyers/${params.id}`, {
        method: "PATCH", // ✅ PATCH instead of POST
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to update");
      } else {
        setBuyer(data);
        setForm((prev: any) => ({ ...prev, updatedAt: data.updatedAt }));
        router.refresh();
      }
    } catch (err) {
      setError("Failed to update");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>Edit Buyer</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Full Name:
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            minLength={2}
            maxLength={80}
          />
        </label>
        <br />

        <label>
          Email:
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </label>
        <br />

        <label>
          Phone:
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            minLength={10}
            maxLength={15}
          />
        </label>
        <br />

        <label>
          City:
          <select name="city" value={form.city} onChange={handleChange} required>
            <option value="Chandigarh">Chandigarh</option>
            <option value="Mohali">Mohali</option>
            <option value="Zirakpur">Zirakpur</option>
            <option value="Panchkula">Panchkula</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <br />

        <label>
          Property Type:
          <select name="propertyType" value={form.propertyType} onChange={handleChange} required>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Plot</option>
            <option>Office</option>
            <option>Retail</option>
          </select>
        </label>
        <br />

        <label>
          BHK:
          <select name="bhk" value={form.bhk} onChange={handleChange}>
            <option value="">--None--</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="Studio">Studio</option>
          </select>
        </label>
        <br />

        <label>
          Purpose:
          <select name="purpose" value={form.purpose} onChange={handleChange} required>
            <option value="Buy">Buy</option>
            <option value="Rent">Rent</option>
          </select>
        </label>
        <br />

        <label>
          Budget Min:
          <input
            name="budgetMin"
            type="number"
            value={form.budgetMin}
            onChange={handleChange}
            min={0}
          />
        </label>
        <br />

        <label>
          Budget Max:
          <input
            name="budgetMax"
            type="number"
            value={form.budgetMax}
            onChange={handleChange}
            min={0}
          />
        </label>
        <br />

        <label>
          Timeline:
          <select name="timeline" value={form.timeline} onChange={handleChange} required>
            <option value="0-3m">0-3m</option>
            <option value="3-6m">3-6m</option>
            <option value=">6m">&gt;6m</option>
            <option value="Exploring">Exploring</option>
          </select>
        </label>
        <br />

        <label>
          Source:
          <select name="source" value={form.source} onChange={handleChange} required>
            <option value="Website">Website</option>
            <option value="Referral">Referral</option>
            <option value="Walk-in">Walk-in</option>
            <option value="Call">Call</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <br />

        <label>
          Notes:
          <textarea name="notes" value={form.notes} onChange={handleChange} maxLength={1000} />
        </label>
        <br />

        <label>
          Status:
          <select name="status" value={form.status} onChange={handleChange} required>
            <option>New</option>
            <option>Qualified</option>
            <option>Contacted</option>
            <option>Visited</option>
            <option>Negotiation</option>
            <option>Converted</option>
            <option>Dropped</option>
          </select>
        </label>
        <br />

        <input type="hidden" name="updatedAt" value={form.updatedAt} />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>
      </form>

      <h2>Change History (last 5)</h2>
      {!buyer.buyerHistory || buyer.buyerHistory.length === 0 ? (
        <p>No history available.</p>
      ) : (
        <ul>
          {buyer.buyerHistory.map((h) => (
            <li key={h.id} style={{ marginBottom: "1rem" }}>
              <b>{new Date(h.changedAt).toLocaleString()}</b> by{" "}
              {h.changedByUser?.name || "Unknown User"}
              <ul>
                {Object.entries(h.diff).map(([field, change]) => (
                  <li key={field}>
                    <b>{field}</b>: {String(change.old)} → {String(change.new)}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
      <style jsx>{`
        .container {
          max-width: 600px;
          margin: 0 auto;
          padding: 2rem;
        }

        h1 {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 1.5rem;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        label {
          display: flex;
          flex-direction: column;
          font-weight: 500;
        }

        input,
        select,
        textarea {
          padding: 0.5rem;
          font-size: 1rem;
          border-radius: 4px;
          border: 1px solid #ccc;
        }

        button {
          padding: 0.6rem 1rem;
          font-size: 1rem;
          background-color: #0070f3;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        button[disabled] {
          background-color: #aaa;
        }

        h2 {
          margin-top: 2rem;
          font-size: 1.5rem;
        }
      `}</style>
    </div>
  );
}
