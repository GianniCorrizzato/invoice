import { PrismaClient } from '@prisma/client'
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";


// Ensure a single PrismaClient instance across hot-reloads in dev
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }



const url = process.env.DATABASE_URL || "file:./dev.db";
const connectionString = url.replace(/^file:/, '');
const adapter = new PrismaBetterSqlite3({ url: connectionString });

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
     adapter
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
