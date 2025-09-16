import { z } from "zod";

export const BuyerRowSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email format").nullable().optional().or(z.literal("")),
  phone: z.string().min(10, "Phone too short").max(15, "Phone too long"),
  city: z.string(),
  propertyType: z.string(),
  bhk: z.string().nullable().optional().or(z.literal("")),
  purpose: z.string(),
  budgetMin: z.string().optional().or(z.literal("")).transform(val => (val === "" ? null : Number(val))).refine(val => val === null || val >= 0, "budgetMin must be non-negative"),
  budgetMax: z.string().optional().or(z.literal("")).transform(val => (val === "" ? null : Number(val))).refine(val => val === null || val >= 0, "budgetMax must be non-negative"),
  timeline: z.string(),
  source: z.string(),
  notes: z.string().nullable().optional().or(z.literal("")),
  tags: z.string().nullable().optional().or(z.literal("")).transform(val => {
    if (!val) return [];
    // assume tags separated by semicolon or comma
    return val.split(",").map(s => s.trim()).filter(s => s.length > 0);
  }),
  status: z.string(),
});
