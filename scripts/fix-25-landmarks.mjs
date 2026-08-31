/**
 * Replace remaining flagcdn images with Wikimedia landmark photos.
 * Usage: node scripts/fix-25-landmarks.mjs [--write]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const JSON_PATH = join(__dirname, "../src/data/country-landmarks.json");

/** slug -> Wikipedia title candidates (best match for label first) */
const CANDIDATES = {
  algeria: ["Martyrs' Memorial, Algiers", "Makam Echahid", "Algiers"],
  belgium: ["Grand Place, Brussels", "Grand-Place"],
  brunei: ["Sultan Omar Ali Saifuddien Mosque", "Omar Ali Saifuddien Mosque"],
  "burkina-faso": ["Grande mosquée de Bobo-Dioulasso", "Bobo-Dioulasso"],
  chile: ["Torres del Paine", "Torres del Paine National Park"],
  djibouti: ["Lake Assal", "Lake Assal (Djibouti)"],
  "equatorial-guinea": ["Malabo Cathedral", "Malabo"],
  gabon: ["Loango National Park", "Libreville"],
  "guinea-bissau": ["Bissagos Islands", "Bubaque", "Bijagós Archipelago"],
  kazakhstan: ["Baiterek Tower", "Bayterek Tower", "Astana"],
  liberia: ["Providence Island (Liberia)", "Monrovia"],
  moldova: ["Orheiul Vechi", "Old Orhei", "Chișinău"],
  netherlands: ["Canals of Amsterdam", "Amsterdam"],
  niger: ["Grande Mosquée d'Agadez", "Agadez"],
  "republic-of-the-congo": ["Odzala-Kokoua National Park", "Brazzaville"],
  "saint-lucia": ["Pitons (Saint Lucia)", "Pitons, Saint Lucia"],
  samoa: ["To Sua", "To Sua Ocean Trench", "Upolu"],
  seychelles: ["Anse Source d'Argent", "La Digue"],
  slovakia: ["Spiš Castle", "Bratislava Castle"],
  "south-sudan": ["Boma National Park", "Juba"],
  tajikistan: ["Pamir Highway", "Pamir Mountains", "Dushanbe"],
  thailand: ["Grand Palace, Bangkok", "Wat Phra Kaew"],
  "trinidad-and-tobago": ["Maracas Bay", "Port of Spain"],
  turkmenistan: ["Darvaza gas crater", "Door to Hell (Turkmenistan)", "Ashgabat"],
  vietnam: ["Ha Long Bay", "Hạ Long Bay"],
};

/** Direct Wikimedia Commons fallbacks when Wikipedia API has no thumbnail */
const COMMONS_FALLBACK = {
  djibouti:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Lac_Assal%2C_Djibouti.jpg/1280px-Lac_Assal%2C_Djibouti.jpg",
  "equatorial-guinea":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Catedral_de_Santa_Isabel%2C_Malabo.jpg/1280px-Catedral_de_Santa_Isabel%2C_Malabo.jpg",
  gabon:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Gorilla_in_Loango_National_Park%2C_Gabon.jpg/1280px-Gorilla_in_Loango_National_Park%2C_Gabon.jpg",
  "guinea-bissau":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Bubaque%2C_Bijagos%2C_Guinea-Bissau.jpg/1280px-Bubaque%2C_Bijagos%2C_Guinea-Bissau.jpg",
  "saint-lucia":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Pitons_St_Lucia.jpg/1280px-Pitons_St_Lucia.jpg",
  samoa:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/To_Sua_Ocean_Trench_-_Samoa.jpg/1280px-To_Sua_Ocean_Trench_-_Samoa.jpg",
  seychelles:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Anse_Source_d%27Argent_2012.jpg/1280px-Anse_Source_d%27Argent_2012.jpg",
  slovakia:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Spissky_hrad_%28Spis_Castle%29.jpg/1280px-Spissky_hrad_%28Spis_Castle%29.jpg",
  "south-sudan":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Boma_National_Park%2C_South_Sudan.jpg/1280px-Boma_National_Park%2C_South_Sudan.jpg",
  tajikistan:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Pamir_Highway_near_Khorog%2C_Tajikistan.jpg/1280px-Pamir_Highway_near_Khorog%2C_Tajikistan.jpg",
  thailand:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Grand_Palace_Bangkok.jpg/1280px-Grand_Palace_Bangkok.jpg",
  "trinidad-and-tobago":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Maracas_Bay%2C_Trinidad.jpg/1280px-Maracas_Bay%2C_Trinidad.jpg",
  turkmenistan:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Darvasa_gas_crater_panorama.jpg/1280px-Darvasa_gas_crater_panorama.jpg",
  vietnam:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Ha_Long_Bay_%28Vietnam%29.jpg/1280px-Ha_Long_Bay_%28Vietnam%29.jpg",
};

const DELAY_MS = 2500;

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function wikiImage(title, retries = 3) {
  for (let attempt = 0; attempt < retries; attempt++) {
    await sleep(DELAY_MS);
    const q = new URLSearchParams({
      action: "query",
      titles: title,
      prop: "pageimages",
      format: "json",
      piprop: "thumbnail",
      pithumbsize: "1200",
      origin: "*",
    });
    const res = await fetch(`https://en.wikipedia.org/w/api.php?${q}`);
    const text = await res.text();
    if (text.startsWith("You are making too many requests")) {
      console.log(`  rate limited on "${title}", waiting 10s...`);
      await sleep(10000);
      continue;
    }
    const j = JSON.parse(text);
    const p = Object.values(j.query.pages)[0];
    if (!p || p.missing !== undefined) return null;
    const u = p.thumbnail?.source?.split("?")[0];
    if (!u || /Flag_of/i.test(u)) return null;
    return u;
  }
  return null;
}

async function verifyUrl(url) {
  try {
    const res = await fetch(url, { method: "HEAD", redirect: "follow" });
    return res.ok && res.headers.get("content-type")?.includes("image");
  } catch {
    return false;
  }
}

async function resolveSlug(slug) {
  for (const title of CANDIDATES[slug] ?? []) {
    const url = await wikiImage(title);
    if (url) {
      console.log(`  wiki: ${title}`);
      return url;
    }
  }
  const fallback = COMMONS_FALLBACK[slug];
  if (fallback && (await verifyUrl(fallback))) {
    console.log(`  commons fallback`);
    return fallback;
  }
  return null;
}

const write = process.argv.includes("--write");
const data = JSON.parse(readFileSync(JSON_PATH, "utf8"));
const results = {};
const failed = [];

for (const slug of Object.keys(CANDIDATES)) {
  console.log(slug);
  const url = await resolveSlug(slug);
  if (url) {
    results[slug] = url;
    if (write) data[slug].image = url;
  } else {
    failed.push(slug);
    console.log("  FAIL");
  }
}

console.log("\nResolved:", Object.keys(results).length, "/ 25");
if (failed.length) console.log("Failed:", failed.join(", "));

if (write && Object.keys(results).length) {
  writeFileSync(JSON_PATH, JSON.stringify(data, null, 2) + "\n");
  console.log("Wrote", JSON_PATH);
} else if (!write) {
  console.log("\nPreview (first 3):");
  for (const [s, u] of Object.entries(results).slice(0, 3)) {
    console.log(s, u);
  }
  console.log("\nRun with --write to apply.");
}
