import { PrismaClient } from "@prisma/client";

declare global {
  // Prevent multiple instances of Prisma Client in dev (hot reloads)
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

export const prisma =
  global.__prisma ||
  new PrismaClient({
    log: ["query", "error", "warn"], // optional, good for debugging
  });

if (process.env.NODE_ENV !== "production") {
  global.__prisma = prisma;
}
