// app/buyers/[id]/page.tsx (server component)
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function BuyerView({ params }: { params: { id: string } }) {
  const id = params.id;
  const buyer = await prisma.buyer.findUnique({ where: { id } });

  if (!buyer) {
    return <div className="p-6">Buyer not found.</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Buyer: {buyer.fullName}</h1>
      <div className="mb-4">
        <Link href="/buyers" className="underline text-blue-600">
          ← Back to list
        </Link>{" "}
        <Link href={`/buyers/${id}/edit`} className="ml-4 underline text-green-600">
          Edit
        </Link>
      </div>

      <table className="table-auto w-full border-collapse border">
        <tbody>
          <tr>
            <td className="p-2 font-semibold border">Name</td>
            <td className="p-2 border">{buyer.fullName}</td>
          </tr>
          <tr>
            <td className="p-2 font-semibold border">Phone</td>
            <td className="p-2 border">{buyer.phone}</td>
          </tr>
          <tr>
            <td className="p-2 font-semibold border">Email</td>
            <td className="p-2 border">{buyer.email ?? "-"}</td>
          </tr>
          <tr>
            <td className="p-2 font-semibold border">City</td>
            <td className="p-2 border">{buyer.city ?? "-"}</td>
          </tr>
          <tr>
            <td className="p-2 font-semibold border">Property</td>
            <td className="p-2 border">{buyer.propertyType ?? "-"}</td>
          </tr>
          <tr>
            <td className="p-2 font-semibold border">Budget</td>
            <td className="p-2 border">
              {buyer.budgetMin ?? "-"} — {buyer.budgetMax ?? "-"}
            </td>
          </tr>
          <tr>
            <td className="p-2 font-semibold border">Timeline</td>
            <td className="p-2 border">{buyer.timeline ?? "-"}</td>
          </tr>
          <tr>
            <td className="p-2 font-semibold border">Status</td>
            <td className="p-2 border">{buyer.status ?? "-"}</td>
          </tr>
          <tr>
            <td className="p-2 font-semibold border">Created</td>
            <td className="p-2 border">{buyer.createdAt?.toISOString()}</td>
          </tr>
          <tr>
            <td className="p-2 font-semibold border">Updated</td>
            <td className="p-2 border">{buyer.updatedAt?.toISOString()}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
