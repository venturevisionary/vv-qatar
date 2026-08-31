import { allCountries } from "../src/lib/countries.ts";

async function checkUrl(url) {
  try {
    const res = await fetch(url, { method: "HEAD", redirect: "follow" });
    if (res.ok) return { ok: true, status: res.status };
    const getRes = await fetch(url, { method: "GET", redirect: "follow" });
    return { ok: getRes.ok, status: getRes.status };
  } catch (error) {
    return { ok: false, status: error.message };
  }
}

const broken = [];
const imageToSlugs = new Map();

for (const country of allCountries) {
  const result = await checkUrl(country.image);
  if (!result.ok) {
    broken.push({
      slug: country.slug,
      name: country.name,
      image: country.image,
      status: result.status,
    });
  }

  const slugs = imageToSlugs.get(country.image) ?? [];
  slugs.push(country.slug);
  imageToSlugs.set(country.image, slugs);
}

const duplicates = [...imageToSlugs.entries()].filter(([, slugs]) => slugs.length > 1);

console.log(`Checked ${allCountries.length} countries`);
console.log(`Broken: ${broken.length}`);
console.log(`Duplicate image URLs: ${duplicates.length}`);

if (broken.length > 0) {
  console.log("\nBroken images:");
  for (const item of broken) {
    console.log(`  ${item.slug} (${item.name}): ${item.status}\n    ${item.image}`);
  }
}

if (duplicates.length > 0) {
  console.log("\nDuplicate images:");
  for (const [url, slugs] of duplicates) {
    console.log(`  ${slugs.join(", ")}\n    ${url}`);
  }
}

process.exit(broken.length > 0 || duplicates.length > 0 ? 1 : 0);
