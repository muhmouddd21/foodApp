import { Environments } from '@/constants/enums';
import { PrismaClient } from '@prisma/client';

// 1. Type safety: extend global with prisma property
const globalForPrisma = global as unknown as { prisma: PrismaClient };

// 2. Export a single PrismaClient instance
export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === Environments.DEV
        ? ['query', 'error', 'warn']
        : ['error'],
  });

// 3. Only cache in global during development
if (process.env.NODE_ENV !== Environments.PROD) globalForPrisma.prisma = db;