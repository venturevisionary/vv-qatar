/** Fix mismatched landmark images for specific countries */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const JSON_PATH = join(__dirname, "../src/data/country-landmarks.json");

const FIXES = {
  algeria: ["Martyrs' Memorial, Algiers", "Makam Echahid"],
  "equatorial-guinea": ["Malabo Cathedral", "Cathedral of Malabo"],
  kazakhstan: ["Baiterek Tower", "Bayterek Tower"],
  liberia: ["Providence Island (Liberia)", "Providence Island, Liberia"],
  "republic-of-the-congo": ["Odzala-Kokoua National Park"],
  samoa: ["To Sua", "To Sua Ocean Trench"],
  slovakia: ["Spiš Castle", "Spissky hrad"],
};

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function wiki(title) {
  await sleep(3000);
  const q = new URLSearchParams({
    action: "query",
    titles: title,
    prop: "pageimages",
    format: "json",
    piprop: "thumbnail",
    pithumbsize: "1200",
    origin: "*",
  });
  const text = await (await fetch(`https://en.wikipedia.org/w/api.php?${q}`)).text();
  if (text.startsWith("You are making too many requests")) return "RATE";
  const j = JSON.parse(text);
  const p = Object.values(j.query.pages)[0];
  if (!p || p.missing !== undefined) return null;
  const u = p.thumbnail?.source?.split("?")[0];
  if (!u || /Flag_of|\.svg|map\.png/i.test(u)) return null;
  return u;
}

const data = JSON.parse(readFileSync(JSON_PATH, "utf8"));

for (const [slug, titles] of Object.entries(FIXES)) {
  console.log(slug, "was:", data[slug].image.slice(-60));
  let url = null;
  for (const t of titles) {
    url = await wiki(t);
    if (url === "RATE") break;
    if (url) {
      console.log("  ->", t);
      data[slug].image = url;
      break;
    }
  }
  if (!url || url === "RATE") console.log("  NO FIX");
}

writeFileSync(JSON_PATH, JSON.stringify(data, null, 2) + "\n");
console.log("Done");
