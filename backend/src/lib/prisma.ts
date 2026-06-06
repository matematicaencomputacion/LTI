import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

/**
 * Lightweight connectivity check used by the /health endpoint.
 * Returns true if Postgres answers a trivial query, false otherwise.
 */
export async function isDatabaseHealthy(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}
