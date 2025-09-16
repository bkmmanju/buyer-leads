// app/api/buyers/[id]/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const id = params.id;
  try {
    const buyer = await prisma.buyer.findUnique({ where: { id } });
    if (!buyer) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(buyer);
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const id = params.id;
  try {
    const body = await req.json();
    // You can validate body here (zod / yup)
    const updated = await prisma.buyer.update({
      where: { id },
      data: {
        fullName: body.fullName,
        phone: body.phone,
        email: body.email ?? null,
        city: body.city ?? null,
        propertyType: body.propertyType ?? null,
        budgetMin: body.budgetMin ?? null,
        budgetMax: body.budgetMax ?? null,
        timeline: body.timeline ?? null,
        status: body.status ?? null,
        // add other fields if needed
      },
    });
    return NextResponse.json(updated);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err?.message ?? "Update failed" }, { status: 500 });
  }
}
