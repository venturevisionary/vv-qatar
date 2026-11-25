/**
 * Copy all public tables from OLD (commented) DATABASE_URL in .env
 * into the ACTIVE DATABASE_URL. Uses pg; no secrets printed.
 */
import fs from "node:fs";
import pg from "pg";

function parseEnvDatabaseUrls(envText) {
  let active = null;
  let commented = null;
  for (const line of envText.split(/\r?\n/)) {
    const m = line.match(/^\s*(#)?\s*DATABASE_URL=(.+)$/);
    if (!m) continue;
    const value = m[2].trim().replace(/^["']|["']$/g, "");
    if (m[1]) commented = value;
    else if (!active) active = value;
  }
  return { active, commented };
}

function hostLabel(url) {
  try {
    const u = new URL(url);
    return `${u.hostname}:${u.port || "5432"} (${u.username})`;
  } catch {
    return "(invalid)";
  }
}

/** Session pooler (5432) for DDL / bulk copy; transaction (6543) often hangs on migrations. */
function toSessionPoolerUrl(raw) {
  try {
    const url = new URL(raw);
    if (url.hostname.includes("pooler.supabase.com") && url.port === "6543") {
      url.port = "5432";
    }
    url.searchParams.delete("pgbouncer");
    return url.toString();
  } catch {
    return raw;
  }
}

async function listTables(client) {
  const { rows } = await client.query(`
    SELECT tablename
    FROM pg_tables
    WHERE schemaname = 'public'
    ORDER BY tablename
  `);
  return rows.map((r) => r.tablename);
}

async function countRows(client, table) {
  const { rows } = await client.query(
    `SELECT COUNT(*)::int AS c FROM ${quoteIdent(table)}`
  );
  return rows[0].c;
}

async function columnTypes(client, table) {
  const { rows } = await client.query(
    `
    SELECT column_name, data_type, udt_name
    FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = $1
    `,
    [table]
  );
  /** @type {Record<string, { dataType: string, udt: string }>} */
  const map = {};
  for (const row of rows) {
    map[row.column_name] = {
      dataType: row.data_type,
      udt: row.udt_name,
    };
  }
  return map;
}

function quoteIdent(name) {
  return `"${String(name).replace(/"/g, '""')}"`;
}

async function main() {
  const envText = fs.readFileSync(".env", "utf8");
  const { active: targetUrl, commented: sourceUrl } = parseEnvDatabaseUrls(envText);

  if (!sourceUrl) {
    console.error("No commented DATABASE_URL found in .env (source/old DB).");
    process.exit(1);
  }
  if (!targetUrl) {
    console.error("No active DATABASE_URL found in .env (target/new DB).");
    process.exit(1);
  }
  if (sourceUrl === targetUrl) {
    console.error("Source and target DATABASE_URL are identical.");
    process.exit(1);
  }

  const targetSessionUrl = toSessionPoolerUrl(targetUrl);

  console.log("Source (old):", hostLabel(sourceUrl));
  console.log("Target (new):", hostLabel(targetUrl));
  console.log("Target session:", hostLabel(targetSessionUrl));

  const source = new pg.Client({
    connectionString: sourceUrl,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 20000,
  });
  const target = new pg.Client({
    connectionString: targetSessionUrl,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 20000,
  });

  await source.connect();
  console.log("Connected to source.");
  await target.connect();
  console.log("Connected to target (session).");

  let targetTables = new Set(await listTables(target));
  if (targetTables.size < 5) {
    console.log("Applying Prisma schema to target (db push)...");
    const { spawnSync } = await import("node:child_process");
    const push = spawnSync(
      "npx",
      ["prisma", "db", "push", "--url", targetSessionUrl],
      {
        env: { ...process.env, DATABASE_URL: targetSessionUrl },
        encoding: "utf8",
        shell: true,
        timeout: 180000,
      }
    );
    if (push.status !== 0) {
      console.error(push.stdout);
      console.error(push.stderr);
      throw new Error("prisma db push failed on target");
    }
    console.log(push.stdout.trim() || "db push ok");
    targetTables = new Set(await listTables(target));
  } else {
    console.log(`Target already has ${targetTables.size} tables — skipping db push.`);
  }

  const sourceTables = await listTables(source);

  // Prefer FK-safe order: defer constraints, copy, restore
  await target.query("BEGIN");
  await target.query("SET session_replication_role = replica");

  const copied = [];
  const skipped = [];

  for (const table of sourceTables) {
    if (table === "_prisma_migrations") {
      skipped.push({ table, reason: "migrations table" });
      continue;
    }
    if (!targetTables.has(table)) {
      skipped.push({ table, reason: "missing on target" });
      continue;
    }

    const srcCount = await countRows(source, table);
    const { rows } = await source.query(`SELECT * FROM ${quoteIdent(table)}`);

    await target.query(`TRUNCATE TABLE ${quoteIdent(table)} CASCADE`);

    if (rows.length === 0) {
      copied.push({ table, rows: 0, from: srcCount });
      continue;
    }

    const columns = Object.keys(rows[0]);
    const colList = columns.map(quoteIdent).join(", ");
    const types = await columnTypes(source, table);

    const normalizeValue = (col, value) => {
      if (value === null || value === undefined) return value;
      if (value instanceof Date) return value;
      if (Buffer.isBuffer(value)) return value;

      const meta = types[col];
      const isJson =
        meta?.dataType === "json" ||
        meta?.dataType === "jsonb" ||
        meta?.udt === "json" ||
        meta?.udt === "jsonb";

      if (isJson && typeof value === "object") {
        return JSON.stringify(value);
      }

      // Keep JS arrays for Postgres array columns (pg serializes them).
      if (Array.isArray(value) && !isJson) {
        return value;
      }

      if (typeof value === "object") {
        return JSON.stringify(value);
      }

      return value;
    };

    // Batch inserts
    const batchSize = 50;
    for (let i = 0; i < rows.length; i += batchSize) {
      const batch = rows.slice(i, i + batchSize);
      const values = [];
      const placeholders = batch.map((row, rowIndex) => {
        const base = rowIndex * columns.length;
        const cells = columns.map((col, colIndex) => {
          values.push(normalizeValue(col, row[col]));
          return `$${base + colIndex + 1}`;
        });
        return `(${cells.join(", ")})`;
      });

      try {
        await target.query(
          `INSERT INTO ${quoteIdent(table)} (${colList}) VALUES ${placeholders.join(", ")}`,
          values
        );
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error(`Insert failed on ${table} (batch @${i}): ${message}`);
      }
    }

    copied.push({ table, rows: rows.length, from: srcCount });
  }

  await target.query("SET session_replication_role = DEFAULT");
  await target.query("COMMIT");

  console.log("\nCopied:");
  for (const item of copied) {
    console.log(`  ${item.table}: ${item.rows} rows`);
  }
  if (skipped.length) {
    console.log("\nSkipped:");
    for (const item of skipped) {
      console.log(`  ${item.table}: ${item.reason}`);
    }
  }

  // Verify a few key tables
  console.log("\nTarget counts:");
  for (const table of [
    "Service",
    "Country",
    "VisaType",
    "BlogPost",
    "AdminUser",
    "SiteSetting",
  ].filter((t) => targetTables.has(t))) {
    const c = await countRows(target, table);
    console.log(`  ${table}: ${c}`);
  }

  await source.end();
  await target.end();
  console.log("\nDone.");
}

main().catch(async (error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
