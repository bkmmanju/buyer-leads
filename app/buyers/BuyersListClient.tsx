"use client";

import { useEffect, useState } from "react";

type Buyer = {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  propertyType: string;
  budgetMin?: number;
  budgetMax?: number;
  timeline: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

type BuyersListClientProps = {
  initialItems: Buyer[];
  total: number;
  page: number;
  pageSize: number;
  filters: Record<string, string>;
};

export default function BuyersListClient({
  initialItems,
  total,
  page,
  pageSize,
  filters,
}: BuyersListClientProps) {
  const [buyers, setBuyers] = useState<Buyer[]>(initialItems);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    propertyType: "",
    budgetMin: "",
    budgetMax: "",
    timeline: "",
    status: "",
  });
  const [error, setError] = useState<string | null>(null);

  // ✅ dropdown filter state
  const [filtersState, setFiltersState] = useState({
    city: "",
    propertyType: "",
    status: "",
    timeline: "",
  });

  useEffect(() => {
    setBuyers(initialItems);
  }, [initialItems]);

  // ✅ Apply search + dropdown filters
  const filteredBuyers = buyers.filter((buyer) => {
    const term = searchTerm.toLowerCase();

    const matchesSearch =
      buyer.fullName.toLowerCase().includes(term) ||
      buyer.phone.toLowerCase().includes(term) ||
      (buyer.email?.toLowerCase().includes(term) ?? false);

    const matchesCity =
      !filtersState.city || buyer.city === filtersState.city;
    const matchesProperty =
      !filtersState.propertyType ||
      buyer.propertyType === filtersState.propertyType;
    const matchesStatus =
      !filtersState.status || buyer.status === filtersState.status;
    const matchesTimeline =
      !filtersState.timeline || buyer.timeline === filtersState.timeline;

    return (
      matchesSearch &&
      matchesCity &&
      matchesProperty &&
      matchesStatus &&
      matchesTimeline
    );
  });

  async function createNewBuyer(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/buyers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          budgetMin: formData.budgetMin
            ? Number(formData.budgetMin)
            : undefined,
          budgetMax: formData.budgetMax
            ? Number(formData.budgetMax)
            : undefined,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create buyer");
      }

      const newBuyer: Buyer = await response.json();
      setBuyers((prev) => [newBuyer, ...prev]);
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        city: "",
        propertyType: "",
        budgetMin: "",
        budgetMax: "",
        timeline: "",
        status: "",
      });
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">
      {/* Search Buyers */}
      <input
        type="text"
        placeholder="Search name | phone | email"
        className="border rounded px-3 py-2 mb-4 w-full md:w-1/3"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* ✅ Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        <select
          className="border rounded px-3 py-2 flex-1 min-w-[150px]"
          value={filtersState.city}
          onChange={(e) =>
            setFiltersState({ ...filtersState, city: e.target.value })
          }
        >
          <option value="">All cities</option>
          <option value="Chandigarh">Chandigarh</option>
          <option value="Mohali">Mohali</option>
          <option value="Zirakpur">Zirakpur</option>
        </select>

        <select
          className="border rounded px-3 py-2 flex-1 min-w-[150px]"
          value={filtersState.propertyType}
          onChange={(e) =>
            setFiltersState({
              ...filtersState,
              propertyType: e.target.value,
            })
          }
        >
          <option value="">All property types</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Plot">Plot</option>
          <option value="Office">Office</option>
            <option value="Retail">Retail</option>
        </select>

        <select
          className="border rounded px-3 py-2 flex-1 min-w-[150px]"
          value={filtersState.status}
          onChange={(e) =>
            setFiltersState({ ...filtersState, status: e.target.value })
          }
        >
          <option value="">All statuses</option>
          <option value="Exploring">Exploring</option>
          <option value="Interested">Interested</option>
          <option value="Qualified">Qualified</option>
          <option value="Negotiation">Negotiation</option>
          <option value="Visited">Visited</option>
          <option value="Dropped">Dropped</option>
          <option value="Contacted">Contacted</option>
        </select>

        <select
          className="border rounded px-3 py-2 flex-1 min-w-[150px]"
          value={filtersState.timeline}
          onChange={(e) =>
            setFiltersState({ ...filtersState, timeline: e.target.value })
          }
        >
          <option value="">All timelines</option>
           <option value="0-3m">0-3m</option>
            <option value="3-6m">3-6m</option>
            <option value=">6m">&gt;6m</option>
            <option value="Exploring">Exploring</option>
        </select>
      </div>

      {/* Buyers Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse border border-black">
          <thead className="bg-gray-100 sticky top-0 z-10">
            <tr>
              <th className="border border-black px-4 py-2 text-left">Name</th>
              <th className="border border-black px-4 py-2 text-left">Phone</th>
              <th className="border border-black px-4 py-2 text-left">Email</th>
              <th className="border border-black px-4 py-2 text-left">City</th>
              <th className="border border-black px-4 py-2 text-left">
                Property Type
              </th>
              <th className="border border-black px-4 py-2 text-left">
                Budget
              </th>
              <th className="border border-black px-4 py-2 text-left">
                Timeline
              </th>
              <th className="border border-black px-4 py-2 text-left">
                Status
              </th>
              <th className="border border-black px-4 py-2 text-left">
                Updated At
              </th>
              <th className="border border-black px-4 py-2 text-left">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {filteredBuyers.length === 0 ? (
              <tr>
                <td
                  colSpan={10}
                  className="border border-black px-4 py-2 text-center"
                >
                  No buyers found
                </td>
              </tr>
            ) : (
              filteredBuyers.map((buyer) => (
                <tr key={buyer.id}>
                  <td className="border border-black px-4 py-2">
                    {buyer.fullName}
                  </td>
                  <td className="border border-black px-4 py-2">
                    {buyer.phone}
                  </td>
                  <td className="border border-black px-4 py-2">
                    {buyer.email ?? "-"}
                  </td>
                  <td className="border border-black px-4 py-2">
                    {buyer.city}
                  </td>
                  <td className="border border-black px-4 py-2">
                    {buyer.propertyType}
                  </td>
                  <td className="border border-black px-4 py-2">
                    {buyer.budgetMin && buyer.budgetMax
                      ? `${buyer.budgetMin} - ${buyer.budgetMax}`
                      : "-"}
                  </td>
                  <td className="border border-black px-4 py-2">
                    {buyer.timeline}
                  </td>
                  <td className="border border-black px-4 py-2">
                    {buyer.status}
                  </td>
                  <td className="border border-black px-4 py-2">
                    {new Date(buyer.updatedAt).toLocaleString()}
                  </td>
                  <td className="border border-black px-4 py-2">
                    <a
                      href={`/buyers/${buyer.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View/Edit
                    </a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredBuyers.length} of {buyers.length} buyers
      </div>
    </div>
  );
}
