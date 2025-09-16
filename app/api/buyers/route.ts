import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Destructure expected fields including status
    const {
      fullName,
      phone,
      email,
      city,
      propertyType,
      budgetMin,
      budgetMax,
      timeline,
      purpose,
      source,
      status,
    } = data;

    // Validate required fields including status
    if (
      !fullName ||
      !phone ||
      !city ||
      !propertyType ||
      !timeline ||
      !purpose ||
      !source ||
      !status
    ) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Create new buyer in the database
    const newBuyer = await prisma.buyer.create({
      data: {
        fullName,
        phone,
        email: email ?? null,
        city,
        propertyType,
        budgetMin: budgetMin !== undefined ? Number(budgetMin) : null,
        budgetMax: budgetMax !== undefined ? Number(budgetMax) : null,
        timeline,
        purpose,
        source,
        status,
      },
    });

    return NextResponse.json({ success: true, buyer: newBuyer });
  } catch (error) {
    console.error("Error in POST /api/buyers:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
