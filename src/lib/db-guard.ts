import { prisma } from "@/lib/prisma";

// Must exceed a cold connect (~2.5s) plus one round trip (~0.4s) to the Supabase pooler.
const PROBE_TIMEOUT_MS = 6_000;
const QUERY_TIMEOUT_MS = 12_000;
const COOLDOWN_MS = 8_000;

type DbState =
  | { kind: "unknown" }
  | { kind: "up" }
  | { kind: "down"; until: number }
  | { kind: "probing"; promise: Promise<boolean> };

let state: DbState = { kind: "unknown" };
let hasLoggedOutage = false;

function rejectAfter(ms: number, message: string) {
  return new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error(message)), ms);
  });
}

function markDown(error: unknown) {
  state = { kind: "down", until: Date.now() + COOLDOWN_MS };
  if (!hasLoggedOutage) {
    hasLoggedOutage = true;
    console.warn(
      "Database content is unavailable; using bundled fallback content.",
      error instanceof Error ? error.message : error
    );
  }
}

async function probeDatabase() {
  await Promise.race([
    prisma.$queryRaw`SELECT 1`,
    rejectAfter(PROBE_TIMEOUT_MS, "Database probe timed out"),
  ]);
}

async function ensureDatabaseReady(): Promise<boolean> {
  if (state.kind === "up") return true;

  if (state.kind === "down") {
    if (Date.now() < state.until) return false;
    state = { kind: "unknown" };
  }

  if (state.kind === "probing") {
    return state.promise;
  }

  const promise = (async () => {
    try {
      await probeDatabase();
      state = { kind: "up" };
      hasLoggedOutage = false;
      return true;
    } catch (error) {
      markDown(error);
      return false;
    }
  })();

  state = { kind: "probing", promise };
  return promise;
}

type DatabaseOrFallbackOptions = {
  /** When false, still query even if a recent timeout marked the DB down. */
  skipIfCoolingDown?: boolean;
  timeoutMs?: number;
  /** When true, a failure returns fallback without putting the whole site in cooldown. */
  isolateFailure?: boolean;
};

/**
 * Runs a Prisma read against the DB, or returns bundled fallback quickly when
 * the database is down / saturated — without waiting on long connection queues.
 */
export async function databaseOrFallback<T>(
  query: () => Promise<T>,
  fallback: T,
  options: DatabaseOrFallbackOptions = {}
): Promise<T> {
  const skipIfCoolingDown = options.skipIfCoolingDown ?? true;
  const timeoutMs = options.timeoutMs ?? QUERY_TIMEOUT_MS;

  if (skipIfCoolingDown) {
    const ready = await ensureDatabaseReady();
    if (!ready) return fallback;
  }

  try {
    return await Promise.race([
      query(),
      rejectAfter(timeoutMs, "Database query timed out"),
    ]);
  } catch (error) {
    if (!options.isolateFailure) {
      markDown(error);
    }
    return fallback;
  }
}
