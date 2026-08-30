import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

const count = await prisma.embassy.count();
const withPhone = await prisma.embassy.count({
  where: { phone: { not: null } },
});
const sample = await prisma.embassy.findMany({
  take: 5,
  include: { country: true },
  orderBy: { name: "asc" },
  where: { address: { not: "Official address pending verification" } },
});

console.log({ count, withPhone });
for (const e of sample) {
  console.log(`- ${e.country.slug}: ${e.phone} | ${e.address}`);
}

await prisma.$disconnect();
await pool.end();
