import { PrismaClient } from "@prisma/client";

// Prevents exhausting DB connections from hot-reloading in dev
const globalForPrisma = globalThis;

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
