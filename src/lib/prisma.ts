import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";

import { requireServerEnv } from "@/lib/env";

const POOL_VERSION = 5;

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  pgPool?: Pool;
  pgPoolVersion?: number;
};

/**
 * Supabase pooler port 5432 = session mode (hard ~15 client cap).
 * Port 6543 = transaction mode (safe for Next.js / many short queries).
 */
function toRuntimeConnectionString(raw: string) {
  try {
    const url = new URL(raw);
    const isSupabasePooler = url.hostname.includes("pooler.supabase.com");
    if (isSupabasePooler && (url.port === "5432" || url.port === "")) {
      url.port = "6543";
    }
    if (isSupabasePooler) {
      url.searchParams.set("pgbouncer", "true");
    }
    return url.toString();
  } catch {
    return raw;
  }
}

const connectionString = toRuntimeConnectionString(requireServerEnv("DATABASE_URL"));

if (globalForPrisma.pgPool && globalForPrisma.pgPoolVersion !== POOL_VERSION) {
  void globalForPrisma.pgPool.end().catch(() => undefined);
  globalForPrisma.pgPool = undefined;
  globalForPrisma.prisma = undefined;
}

const pool =
  globalForPrisma.pgPool ??
  new Pool({
    connectionString,
    // Transaction pooler can handle more short-lived clients than session mode.
    max: 8,
    // A fresh TLS connection to the Sydney pooler takes ~1.7–2.5s, so keep warm ones around.
    idleTimeoutMillis: 60_000,
    connectionTimeoutMillis: 10_000,
    allowExitOnIdle: true,
  });

const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

globalForPrisma.pgPool = pool;
globalForPrisma.pgPoolVersion = POOL_VERSION;
globalForPrisma.prisma = prisma;
