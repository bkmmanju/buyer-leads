// app/buyers/page.tsx
import { prisma } from '@/lib/prisma';
import BuyersListClient from './BuyersListClient';
import type { Prisma } from '@prisma/client';
import ImportExport from './ImportExport';

const PAGE_SIZE = 10;

type SearchParams = {
  page?: string | string[];
  city?: string | string[];
  propertyType?: string | string[];
  status?: string | string[];
  timeline?: string | string[];
  search?: string | string[];
};

export default async function Page({ searchParams }: { searchParams?: SearchParams }) {
  const sp = (searchParams ?? {}) as Record<string, string | undefined>;

  const page = Math.max(1, Number(Array.isArray(sp.page) ? sp.page[0] : sp.page ?? '1'));
  const city = Array.isArray(sp.city) ? sp.city[0] : sp.city;
  const propertyType = Array.isArray(sp.propertyType) ? sp.propertyType[0] : sp.propertyType;
  const status = Array.isArray(sp.status) ? sp.status[0] : sp.status;
  const timeline = Array.isArray(sp.timeline) ? sp.timeline[0] : sp.timeline;
  const search = Array.isArray(sp.search) ? sp.search[0] : sp.search;

  const where: Prisma.BuyerWhereInput = {};

  if (city) where.city = city;
  if (propertyType) where.propertyType = propertyType;
  if (status) where.status = status;
  if (timeline) where.timeline = timeline;

  if (search) {
    where.OR = [
      { fullName: { contains: search} },
      { phone: { contains: search } },
      { email: { contains: search} },
    ];
  }

  const [total, items] = await prisma.$transaction([
    prisma.buyer.count({ where }),
    prisma.buyer.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);

  // Convert dates to ISO string
const safeItems = items.map((item: { createdAt: Date | string; updatedAt: Date | string }) => ({
  ...item,
  createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : null,
  updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : null,
}));
  const filters = {
    city: city ?? '',
    propertyType: propertyType ?? '',
    status: status ?? '',
    timeline: timeline ?? '',
    search: search ?? '',
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Buyer Leads</h1>
      <ImportExport />

      <BuyersListClient
        initialItems={safeItems}
        total={total}
        page={page}
        pageSize={PAGE_SIZE}
        filters={filters}
      />
    </div>
  );
}
