import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import { parse } from 'papaparse';

const BuyerSchema = z.object({
  fullName: z.string().min(1),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().min(7),
  city: z.string(),
  propertyType: z.enum(['Apartment', 'Villa', 'Plot', 'Office', 'Retail']),
  bhk: z.string().optional(),
  purpose: z.enum(['Buy', 'Rent']),
  budgetMin: z.coerce.number().nullable().optional(),
  budgetMax: z.coerce.number().nullable().optional(),
  timeline: z.string(),
  source: z.string(),
  notes: z.string().optional().or(z.literal('')),
  tags: z.string().transform((val) => val.split(',').map((v) => v.trim())).optional(),
  status: z.enum(['New', 'Qualified', 'Contacted', 'Visited', 'Negotiation', 'Converted', 'Dropped']),
});

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file') as File;

  if (!file) {
    return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
  }

  const text = await file.text();
  const parsed = parse(text, {
    header: true,
    skipEmptyLines: true,
  });

  const data = parsed.data as Record<string, any>[];
  const errors: any[] = [];
  const validBuyers: any[] = [];

  data.forEach((row, index) => {
    try {
      const validated = BuyerSchema.parse(row);
      validBuyers.push(validated);
    } catch (err) {
      errors.push({ row: index + 2, error: (err as any).errors });
    }
  });

  if (errors.length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  try {
    await prisma.$transaction(
      validBuyers.map((buyer) =>
        prisma.buyer.create({
          data: {
            ...buyer,
          },
        })
      )
    );
    return NextResponse.json({ success: true, count: validBuyers.length });
  } catch (e) {
    return NextResponse.json({ error: 'Insert failed' }, { status: 500 });
  }
}
