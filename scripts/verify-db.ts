import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";

async function main() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

  const [countries, visas, services, settings, offices, pages, embassies] =
    await Promise.all([
      prisma.country.count(),
      prisma.visaType.count(),
      prisma.service.count(),
      prisma.siteSetting.count(),
      prisma.officeLocation.count(),
      prisma.pageContent.count(),
      prisma.embassy.count(),
    ]);

  console.log(
    JSON.stringify(
      { countries, visas, services, settings, offices, pages, embassies },
      null,
      2
    )
  );

  await prisma.$disconnect();
  await pool.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
