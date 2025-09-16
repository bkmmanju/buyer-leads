"use client";

import React, { useState } from "react";

type City = "Chandigarh" | "Mohali" | "Zirakpur" | "Panchkula" | "Other";
type PropertyType = "Apartment" | "Villa" | "Plot" | "Office";
type Purpose = "Buy" | "Rent" | "Other";
type Timeline = "Exploring" | "1-3 months" | "3-6 months" | "6+ months";
type Source = "Website" | "Referral" | "Walk-in" | "Other";
type Status = "New" | "Qualified" | "Contacted" | "Visited" | "Negotiation" | "Converted" | "Dropped";

interface BuyerForm {
  fullName: string;
  phone: string;
  city: City;
  propertyType: PropertyType;
  purpose: Purpose;
  timeline: Timeline;
  source: Source;
  status: Status;
}

const initialForm: BuyerForm = {
  fullName: "",
  phone: "",
  city: "Chandigarh",
  propertyType: "Apartment",
  purpose: "Buy",
  timeline: "Exploring",
  source: "Website",
   status: "New", 
};

export default function NewBuyerPage() {
  const [form, setForm] = useState<BuyerForm>(initialForm);
  const [message, setMessage] = useState<string>("");
  const [isSaving, setIsSaving] = useState<boolean>(false);

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validateForm(): string | null {
    const name = form.fullName.trim();
    if (!name) return "Full name is required.";
    if (name.length < 2) return "Full name must be at least 2 characters.";

    const digitsOnly = form.phone.replace(/\D/g, "");
    if (!digitsOnly) return "Phone is required.";
    if (digitsOnly.length < 10 || digitsOnly.length > 15)
      return "Phone must contain 10–15 digits (country code OK).";

    if (!form.city) return "City is required.";
    if (!form.propertyType) return "Property type is required.";
    if (!form.purpose) return "Purpose is required.";
    if (!form.timeline) return "Timeline is required.";
    if (!form.source) return "Source is required.";
    if (!form.status) return "Status is required.";  // Validate status

    return null; // valid
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    const validationError = validateForm();
    if (validationError) {
      setMessage("❌ " + validationError);
      return;
    }

    setIsSaving(true);
    setMessage("Saving...");

    try {
      const payload = {
        ...form,
        fullName: form.fullName.trim(),
        phone: form.phone.replace(/\D/g, ""),
      };

      const res = await fetch("/api/buyers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setMessage("✅ Lead created!");
        setForm(initialForm);
      } else {
        let errJson: any = { error: "Unknown server error" };
        try {
          errJson = await res.json();
        } catch {
          // ignore
        }
        setMessage("❌ " + (errJson?.error || "Server returned an error"));
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Network error or invalid response");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 16 }}>
      <h1 style={{ marginBottom: 12 }}>➕ New Buyer</h1>

      <form onSubmit={handleSubmit}>
        <label style={{ display: "block", marginBottom: 8 }}>
          Full name
          <input
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleInputChange}
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          />
        </label>

        <label style={{ display: "block", marginBottom: 8 }}>
          Phone
          <input
            name="phone"
            placeholder="Phone (digits only or +country format allowed)"
            value={form.phone}
            onChange={handleInputChange}
            required
            inputMode="tel"
            title="Enter phone number (10–15 digits). Country code allowed."
            maxLength={30}
            autoComplete="tel"
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          />
        </label>

        <label style={{ display: "block", marginBottom: 8 }}>
          City
          <select
            name="city"
            value={form.city}
            onChange={handleInputChange}
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          >
            <option value="Chandigarh">Chandigarh</option>
            <option value="Mohali">Mohali</option>
            <option value="Zirakpur">Zirakpur</option>
            <option value="Panchkula">Panchkula</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label style={{ display: "block", marginBottom: 8 }}>
          Property Type
          <select
            name="propertyType"
            value={form.propertyType}
            onChange={handleInputChange}
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          >
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="Plot">Plot</option>
            <option value="Office">Office</option>
          </select>
        </label>

        <label style={{ display: "block", marginBottom: 8 }}>
          Purpose
          <select
            name="purpose"
            value={form.purpose}
            onChange={handleInputChange}
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          >
            <option value="Buy">Buy</option>
            <option value="Rent">Rent</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label style={{ display: "block", marginBottom: 8 }}>
          Timeline
          <select
            name="timeline"
            value={form.timeline}
            onChange={handleInputChange}
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          >
            <option value="Exploring">Exploring</option>
            <option value="1-3 months">1-3 months</option>
            <option value="3-6 months">3-6 months</option>
            <option value="6+ months">6+ months</option>
          </select>
        </label>

        <label style={{ display: "block", marginBottom: 12 }}>
          Source
          <select
            name="source"
            value={form.source}
            onChange={handleInputChange}
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          >
            <option value="Website">Website</option>
            <option value="Referral">Referral</option>
            <option value="Walk-in">Walk-in</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <label style={{ display: "block", marginBottom: 8 }}>
          Status
          <select
            name="status"
            value={form.status}
            onChange={handleInputChange}
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          >
            <option value="New">New</option>
            <option value="Qualified">Qualified</option>
            <option value="Contacted">Contacted</option>
            <option value="Visited">Visited</option>
            <option value="Negotiation">Negotiation</option>
            <option value="Converted">Converted</option>
            <option value="Dropped">Dropped</option>
          </select>
        </label>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="submit"
            disabled={isSaving}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "1px solid #ccc",
              cursor: isSaving ? "not-allowed" : "pointer",
            }}
          >
            {isSaving ? "Saving…" : "Save"}
          </button>

          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setMessage("");
            }}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "1px solid #ccc",
              background: "transparent",
            }}
          >
            Reset
          </button>
        </div>
      </form>

      {message && (
        <p style={{ marginTop: 12, whiteSpace: "pre-wrap" }} aria-live="polite">
          {message}
        </p>
      )}
    </div>
  );
}
