// lib/validation/buyer.ts
import { z } from "zod";

export const buyerSchema = z.object({
  fullName: z.string().min(2).max(80),
  email: z.string().email().optional().or(z.literal("")).transform(v => (v === "" ? undefined : v)),
  phone: z.string().regex(/^\d{10,15}$/, "Phone must be 10-15 digits"),
  city: z.enum(["Chandigarh","Mohali","Zirakpur","Panchkula","Other"]),
  propertyType: z.enum(["Apartment","Villa","Plot","Office","Retail"]),
  bhk: z.enum(["1","2","3","4","Studio"]).optional(),
  purpose: z.enum(["Buy","Rent"]),
  budgetMin: z.number().int().nonnegative().optional(),
  budgetMax: z.number().int().nonnegative().optional(),
  timeline: z.enum(["0-3m","3-6m",">6m","Exploring"]),
  source: z.enum(["Website","Referral","Walk-in","Call","Other"]),
  status: z.enum(["New","Qualified","Contacted","Visited","Negotiation","Converted","Dropped"]).optional(),
  notes: z.string().max(1000).optional(),
  tags: z.array(z.string()).optional(),
});
export const buyerCreateSchema = buyerSchema.refine(
  (data) => {
    if (data.budgetMin != null && data.budgetMax != null) {
      return data.budgetMax >= data.budgetMin;
    }
    return true;
  },
  { message: "budgetMax must be >= budgetMin", path: ["budgetMax"] }
).refine(
  (data) => {
    if (["Apartment","Villa"].includes(data.propertyType)) {
      return !!data.bhk;
    }
    return true;
  },
  { message: "bhk required for Apartment or Villa", path: ["bhk"] }
);
