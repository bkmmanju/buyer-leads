// app/buyers/[id]/edit/page.tsx (server)
import { prisma } from "@/lib/prisma";
import EditBuyerForm from "./EditBuyerForm";

export default async function EditBuyerPage({ params }: { params: { id: string } }) {
  const id = params.id;
  const buyer = await prisma.buyer.findUnique({ where: { id } });

  if (!buyer) return <div className="p-6">Buyer not found</div>;

  // Convert dates to ISO
  const safeBuyer = { ...buyer, createdAt: buyer.createdAt?.toISOString(), updatedAt: buyer.updatedAt?.toISOString() };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Edit Buyer</h1>
      <EditBuyerForm initialBuyer={safeBuyer} />
    </div>
  );
}
