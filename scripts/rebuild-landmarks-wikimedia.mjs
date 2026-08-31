/**
 * Rebuild country-landmarks.json using Wikipedia/Wikimedia photos
 * so each card shows the actual famous place named in the label.
 *
 * Usage: npx tsx scripts/rebuild-landmarks-wikimedia.mjs [--write]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { allCountries } from "../src/lib/countries.ts";
import { LANDMARKS } from "./build-country-landmarks.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUTPUT = join(ROOT, "src/data/country-landmarks.json");

const ISO_BY_SLUG = Object.fromEntries(
  allCountries.map((country) => [country.slug, country.code.toLowerCase()])
);

/** Precise Wikipedia article titles for landmark photos. */
const WIKI_OVERRIDES = {
  afghanistan: "Band-e Amir National Park",
  albania: "Berat",
  algeria: "Martyrs' Memorial, Algiers",
  andorra: "Andorra la Vella",
  angola: "Luanda",
  "antigua-and-barbuda": "Nelson's Dockyard",
  argentina: "Obelisco de Buenos Aires",
  armenia: "Mount Ararat",
  australia: "Sydney Opera House",
  austria: "Schönbrunn Palace",
  azerbaijan: "Flame Towers",
  bahamas: "Nassau, Bahamas",
  bahrain: "Bahrain World Trade Center",
  bangladesh: "Sundarbans",
  barbados: "Bridgetown",
  belarus: "Independence Square, Minsk",
  belgium: "Grand Place, Brussels",
  belize: "Great Blue Hole",
  benin: "Royal Palaces of Abomey",
  bhutan: "Paro Taktsang",
  bolivia: "Salar de Uyuni",
  "bosnia-and-herzegovina": "Stari Most",
  botswana: "Okavango Delta",
  brazil: "Christ the Redeemer (statue)",
  brunei: "Sultan Omar Ali Saifuddien Mosque",
  bulgaria: "Alexander Nevsky Cathedral, Sofia",
  "burkina-faso": "Grande mosquée de Bobo-Dioulasso",
  burundi: "Lake Tanganyika",
  cambodia: "Angkor Wat",
  cameroon: "Mount Cameroon",
  canada: "Banff National Park",
  "cape-verde": "Praia",
  "central-african-republic": "Dzanga-Sangha Special Reserve",
  chad: "Ennedi Plateau",
  chile: "Torres del Paine",
  china: "Great Wall of China",
  colombia: "Cartagena, Colombia",
  comoros: "Mount Karthala",
  "costa-rica": "Arenal Volcano",
  croatia: "Dubrovnik",
  cuba: "Malecón, Havana",
  cyprus: "Kyrenia",
  czechia: "Charles Bridge",
  denmark: "Nyhavn",
  djibouti: "Lake Assal",
  dominica: "Boiling Lake",
  "dominican-republic": "Ciudad Colonial (Santo Domingo)",
  "dr-congo": "Virunga National Park",
  ecuador: "Galápagos Islands",
  egypt: "Great Pyramid of Giza",
  "el-salvador": "Santa Ana Volcano (El Salvador)",
  "equatorial-guinea": "Malabo Cathedral",
  eritrea: "Asmara",
  estonia: "Tallinn Old Town",
  eswatini: "Mlilwane Wildlife Sanctuary",
  ethiopia: "Rock-Hewn Churches, Lalibela",
  fiji: "Mamanuca Islands",
  finland: "Helsinki Cathedral",
  france: "Eiffel Tower",
  gabon: "Loango National Park",
  gambia: "Arch 22",
  georgia: "Tbilisi",
  germany: "Brandenburg Gate",
  ghana: "Black Star Square",
  greece: "Parthenon",
  grenada: "St. George's, Grenada",
  guatemala: "Tikal",
  guinea: "Fouta Djallon",
  "guinea-bissau": "Bissagos Islands",
  guyana: "Kaieteur Falls",
  haiti: "Citadelle Laferrière",
  honduras: "Copán",
  hungary: "Hungarian Parliament Building",
  iceland: "Blue Lagoon (geothermal spa)",
  india: "Taj Mahal",
  indonesia: "Borobudur",
  iran: "Naqsh-e Jahan Square",
  iraq: "Ziggurat of Ur",
  ireland: "Cliffs of Moher",
  israel: "Old City (Jerusalem)",
  italy: "Colosseum",
  "ivory-coast": "Basilica of Our Lady of Peace of Yamoussoukro",
  jamaica: "Dunn's River Falls",
  japan: "Mount Fuji",
  jordan: "Al-Khazneh",
  kazakhstan: "Bayterek",
  kenya: "Maasai Mara",
  kiribati: "Kiritimati",
  kuwait: "Kuwait Towers",
  kyrgyzstan: "Issyk-Kul",
  laos: "Luang Prabang",
  latvia: "Riga Old Town",
  lebanon: "Jeita Grotto",
  lesotho: "Maletsunyane Falls",
  liberia: "Providence Island (Liberia)",
  libya: "Leptis Magna",
  liechtenstein: "Vaduz Castle",
  lithuania: "Gediminas Tower",
  luxembourg: "Luxembourg City",
  madagascar: "Avenue of the Baobabs",
  malawi: "Lake Malawi",
  malaysia: "Petronas Towers",
  maldives: "Malé",
  mali: "Great Mosque of Djenné",
  malta: "Grand Harbour, Malta",
  "marshall-islands": "Bikini Atoll",
  mauritania: "Chinguetti",
  mauritius: "Le Morne Brabant",
  mexico: "Chichen Itza",
  micronesia: "Nan Madol",
  moldova: "Orheiul Vechi",
  monaco: "Monte Carlo",
  mongolia: "Gobi Desert",
  montenegro: "Bay of Kotor",
  morocco: "Hassan II Mosque",
  mozambique: "Bazaruto Archipelago",
  myanmar: "Shwedagon Pagoda",
  namibia: "Sossusvlei",
  nauru: "Anibare Bay",
  nepal: "Mount Everest",
  netherlands: "Amsterdam canal belt",
  "new-zealand": "Milford Sound",
  nicaragua: "Granada, Nicaragua",
  niger: "Grande Mosquée d'Agadez",
  nigeria: "Zuma Rock",
  "north-korea": "Juche Tower",
  "north-macedonia": "Lake Ohrid",
  norway: "Geirangerfjord",
  oman: "Sultan Qaboos Grand Mosque",
  pakistan: "Badshahi Mosque",
  palau: "Rock Islands",
  panama: "Panama Canal",
  "papua-new-guinea": "Mount Wilhelm",
  paraguay: "Itaipu Dam",
  peru: "Machu Picchu",
  philippines: "Banaue Rice Terraces",
  poland: "Warsaw Old Town",
  portugal: "Belém Tower",
  qatar: "Doha",
  "republic-of-the-congo": "Odzala-Kokoua National Park",
  romania: "Bran Castle",
  russia: "Red Square",
  rwanda: "Volcanoes National Park",
  "saint-kitts-and-nevis": "Brimstone Hill Fortress National Park",
  "saint-lucia": "Pitons",
  "saint-vincent-and-the-grenadines": "La Soufrière (Saint Vincent)",
  samoa: "To Sua Ocean Trench",
  "san-marino": "Guaita",
  "s-o-tom-and-pr-ncipe": "Pico Cão Grande",
  "saudi-arabia": "Kingdom Centre",
  senegal: "African Renaissance Monument",
  serbia: "Belgrade Fortress",
  seychelles: "Anse Source d'Argent",
  "sierra-leone": "Cotton Tree (Sierra Leone)",
  singapore: "Marina Bay Sands",
  slovakia: "Spiš Castle",
  slovenia: "Lake Bled",
  "solomon-islands": "Marovo Lagoon",
  somalia: "Laas Geel",
  "south-africa": "Table Mountain",
  "south-korea": "Gyeongbokgung",
  "south-sudan": "Boma National Park",
  spain: "Sagrada Família",
  "sri-lanka": "Sigiriya",
  sudan: "Pyramids of Meroë",
  suriname: "Paramaribo",
  sweden: "Gamla stan",
  switzerland: "Matterhorn",
  syria: "Palmyra",
  tajikistan: "Pamir Highway",
  tanzania: "Mount Kilimanjaro",
  thailand: "Grand Palace, Bangkok",
  "timor-leste": "Cristo Rei of Dili",
  togo: "Koutammakou",
  tonga: "Haʻamonga ʻa Maui",
  "trinidad-and-tobago": "Maracas Bay",
  tunisia: "Amphitheatre of El Jem",
  "t-rkiye": "Hagia Sophia",
  turkmenistan: "Door to Hell",
  tuvalu: "Funafuti",
  uganda: "Murchison Falls National Park",
  ukraine: "Saint Sophia Cathedral, Kyiv",
  "united-arab-emirates": "Burj Khalifa",
  "united-kingdom": "Big Ben",
  "united-states": "Statue of Liberty",
  uruguay: "Montevideo",
  uzbekistan: "Registan",
  vanuatu: "Mount Yasur",
  "vatican-city": "St. Peter's Basilica",
  venezuela: "Angel Falls",
  vietnam: "Ha Long Bay",
  yemen: "Old City of Sana'a",
  zambia: "Victoria Falls, Zambia",
  zimbabwe: "Victoria Falls Bridge",
};

function labelToWiki(label) {
  return label.split(/\s*[\/&]\s*/)[0].trim();
}

function isFlagImage(url) {
  return /Flag_of|flag_of/i.test(url);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWikiImage(title, attempt = 0) {
  const params = new URLSearchParams({
    action: "query",
    titles: title,
    prop: "pageimages",
    format: "json",
    piprop: "thumbnail",
    pithumbsize: "1200",
    origin: "*",
  });

  const res = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, {
    signal: AbortSignal.timeout(15000),
  });

  const text = await res.text();
  if (text.startsWith("You are making too many requests")) {
    if (attempt < 4) {
      await sleep(3000 + attempt * 2000);
      return fetchWikiImage(title, attempt + 1);
    }
    return null;
  }

  if (!res.ok) return null;

  const data = JSON.parse(text);
  const page = Object.values(data.query?.pages ?? {})[0];
  if (!page || page.missing !== undefined) return null;

  const url = page.thumbnail?.source ?? null;
  if (!url || isFlagImage(url)) return null;
  return url.split("?")[0];
}

async function verifyImage(url) {
  try {
    const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15000) });
    if (!res.ok) return false;
    const buf = await res.arrayBuffer();
    return buf.byteLength > 8000;
  } catch {
    return false;
  }
}

function flagFallback(slug) {
  const code = ISO_BY_SLUG[slug];
  if (!code || code.length !== 2) return null;
  return `https://flagcdn.com/w1280/${code}.jpg`;
}

async function resolveImage(slug, label, { allowFlagFallback = true } = {}) {
  const candidates = [
    WIKI_OVERRIDES[slug],
    labelToWiki(label),
    label,
  ].filter(Boolean);

  const seen = new Set();
  for (const title of candidates) {
    if (seen.has(title)) continue;
    seen.add(title);

    const image = await fetchWikiImage(title);
    await sleep(900);
    if (image && (await verifyImage(image))) {
      return { image, source: `wiki:${title}` };
    }
  }

  if (!allowFlagFallback) return null;

  const flag = flagFallback(slug);
  if (flag && (await verifyImage(flag))) {
    return { image: flag, source: "flagcdn" };
  }

  return null;
}

async function main() {
  const write = process.argv.includes("--write");
  const fixOnly = process.argv.includes("--fix-only");
  const existing = JSON.parse(readFileSync(OUTPUT, "utf8"));
  const output = { ...existing };
  const failures = [];

  const targets = LANDMARKS.filter(([slug]) => {
    if (!fixOnly) return true;
    const image = existing[slug]?.image ?? "";
    return image.includes("flagcdn.com") || /photos\/1179/.test(image);
  });

  console.log(`Processing ${targets.length} country landmark images...\n`);

  for (const [slug, label] of targets.map(([s, l]) => [s, l])) {
    const resolved = await resolveImage(slug, label, {
      allowFlagFallback: !fixOnly,
    });
    if (!resolved) {
      failures.push(slug);
      console.log(`FAIL ${slug} — kept existing`);
      continue;
    }

    output[slug] = { image: resolved.image, label };
    console.log(`OK   ${slug} (${resolved.source})`);
  }

  const urls = Object.values(output).map((entry) => entry.image);
  const unique = new Set(urls);
  const dupCount = urls.length - unique.size;

  let broken = 0;
  for (const [slug, entry] of Object.entries(output)) {
    if (/photos\/1179/.test(entry.image) || !(await verifyImage(entry.image))) {
      broken++;
      console.log(`BROKEN ${slug}`);
    }
  }

  console.log(`\nDone: ${targets.length - failures.length}/${targets.length} processed`);
  console.log(`Failures: ${failures.length}, Broken: ${broken}, Duplicates: ${dupCount}`);

  if (write) {
    writeFileSync(OUTPUT, `${JSON.stringify(output, null, 2)}\n`);
    console.log(`Wrote ${OUTPUT}`);
  } else {
    console.log("Dry run — pass --write to save");
  }

  if (failures.length > 0 || broken > 0 || dupCount > 0) {
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
