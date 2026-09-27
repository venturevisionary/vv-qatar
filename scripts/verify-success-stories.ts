import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";

async function main() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

  const stories = await prisma.successStory.findMany({
    where: { isPublished: true },
    include: { country: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  console.log(
    JSON.stringify(
      {
        count: stories.length,
        stories: stories.map((story) => ({
          name: story.clientName,
          country: story.country?.name ?? null,
          service: story.serviceSlug,
          visa: story.visaType,
        })),
      },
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
