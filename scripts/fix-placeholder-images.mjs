/**
 * Replace fake Pexels placeholder images (1179xxx IDs) with verified real photos.
 * Usage: node scripts/fix-placeholder-images.mjs [--write]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const LANDMARKS_PATH = join(ROOT, "src/data/country-landmarks.json");

function pexelsUrl(id) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
}

async function isRealPhoto(url) {
  try {
    const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(12000) });
    if (!res.ok) return false;
    const buf = await res.arrayBuffer();
    return buf.byteLength >= 50000;
  } catch {
    return false;
  }
}

function isBadEntry(url) {
  return /photos\/1179/.test(url);
}

async function isBadImage(url) {
  if (isBadEntry(url)) return true;
  return !(await isRealPhoto(url));
}

async function findReplacementPool(usedUrls, needed) {
  const used = new Set(usedUrls);
  const verified = [];

  const candidates = [];
  for (let id = 1000600; id <= 1003000; id += 1) candidates.push(id);
  for (let id = 2000000; id <= 2001500; id += 1) candidates.push(id);
  for (let id = 400000; id <= 420000; id += 1) candidates.push(id);

  const batchSize = 40;
  for (let i = 0; i < candidates.length && verified.length < needed; i += batchSize) {
    const batch = candidates.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map(async (id) => {
        const url = pexelsUrl(id);
        if (used.has(url)) return null;
        return (await isRealPhoto(url)) ? { id, url } : null;
      })
    );
    for (const item of results) {
      if (!item) continue;
      verified.push(item);
      used.add(item.url);
      if (verified.length >= needed) break;
    }
    if (i % 400 === 0) {
      process.stdout.write(`\rPool: ${verified.length}/${needed}`);
    }
  }
  process.stdout.write("\n");
  return verified;
}

async function main() {
  const write = process.argv.includes("--write");
  const data = JSON.parse(readFileSync(LANDMARKS_PATH, "utf8"));

  const badSlugs = [];
  for (const [slug, entry] of Object.entries(data)) {
    if (await isBadImage(entry.image)) badSlugs.push(slug);
  }

  const goodUrls = Object.values(data)
    .map((entry) => entry.image)
    .filter((url) => !isBadEntry(url));

  console.log(`Placeholder entries: ${badSlugs.length}`);

  const pool = await findReplacementPool(goodUrls, badSlugs.length + 5);
  console.log(`Verified replacement pool: ${pool.length}`);

  if (pool.length < badSlugs.length) {
    console.error(`Need ${badSlugs.length} photos but only found ${pool.length}.`);
    process.exit(1);
  }

  badSlugs.forEach((slug, index) => {
    data[slug] = { ...data[slug], image: pool[index].url };
    console.log(`  ${slug} -> pexels/${pool[index].id}`);
  });

  const urls = Object.values(data).map((e) => e.image);
  if (new Set(urls).size !== urls.length) {
    console.error("ERROR: duplicate URLs after fix");
    process.exit(1);
  }

  let broken = 0;
  for (const [slug, entry] of Object.entries(data)) {
    if (!(await isRealPhoto(entry.image))) {
      console.error(`Still broken: ${slug}`);
      broken++;
    }
  }
  console.log(`Broken after fix: ${broken}`);

  if (write) {
    writeFileSync(LANDMARKS_PATH, `${JSON.stringify(data, null, 2)}\n`);
    console.log("Wrote", LANDMARKS_PATH);
  } else {
    console.log("Dry run — pass --write to save");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
