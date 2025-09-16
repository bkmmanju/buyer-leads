import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { unparse } from 'papaparse';

export async function GET() {
  const buyers = await prisma.buyer.findMany();

  const csv = unparse(
    buyers.map((b) => ({
      fullName: b.fullName,
      email: b.email,
      phone: b.phone,
      city: b.city,
      propertyType: b.propertyType,
      bhk: b.bhk,
      purpose: b.purpose,
      budgetMin: b.budgetMin,
      budgetMax: b.budgetMax,
      timeline: b.timeline,
      source: b.source,
      notes: b.notes,
      tags: b.tags?.join(', ') || '',
      status: b.status,
    }))
  );

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename=buyers.csv',
    },
  });
}
