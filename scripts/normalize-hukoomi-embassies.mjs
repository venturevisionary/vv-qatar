import fs from "node:fs";
import path from "node:path";
import rawCountries from "world-countries";

function toSlug(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const sovereign = rawCountries.filter(
  (c) => c.unMember === true || c.independent === true
);
const bySlug = new Map(
  sovereign.map((c) => {
    const name = c.name?.common || "Unknown";
    return [toSlug(name), name];
  })
);

const NAME_ALIASES = {
  "brunei darussalam": "brunei",
  "czech republic": "czechia",
  "united states of america": "united-states",
  "united states": "united-states",
  "russian federation": "russia",
  "korea, republic of": "south-korea",
  "republic of korea": "south-korea",
  "south korea": "south-korea",
  "democratic people's republic of korea": "north-korea",
  "syrian arab republic": "syria",
  "iran (islamic republic of)": "iran",
  "viet nam": "vietnam",
  "united republic of tanzania": "tanzania",
  "republic of moldova": "moldova",
  "bolivia (plurinational state of)": "bolivia",
  "venezuela (bolivarian republic of)": "venezuela",
  "lao people's democratic republic": "laos",
  "state of palestine": "palestine",
  "cote divoire": "ivory-coast",
  "côte d'ivoire": "ivory-coast",
  "ivory coast": "ivory-coast",
  "congo": "republic-of-the-congo",
  "republic of the congo": "republic-of-the-congo",
  "democratic republic of the congo": "dr-congo",
  "congo-kinshasa": "dr-congo",
  "the gambia": "gambia",
  "the netherlands": "netherlands",
  "netherlands": "netherlands",
  "the philippines": "philippines",
  philippines: "philippines",
  turkey: "t-rkiye",
  türkiye: "t-rkiye",
  turkiye: "t-rkiye",
  kosovo: "kosovo",
  palestine: "palestine",
  "state of palestine": "palestine",
  swaziland: "eswatini",
  "east timor": "timor-leste",
  macedonia: "north-macedonia",
  holland: "netherlands",
  uk: "united-kingdom",
  usa: "united-states",
  uae: "united-arab-emirates",
};

function normalizePhone(value) {
  const cleaned = String(value || "").replace(/\s+/g, " ").trim();
  if (!cleaned) return "";
  const digits = cleaned.replace(/[^\d+]/g, "");
  if (digits.startsWith("+974") && digits.length >= 12) {
    const local = digits.slice(4);
    if (local.length === 8) {
      return `(+974) ${local.slice(0, 4)} ${local.slice(4)}`;
    }
  }
  return cleaned;
}

function resolveCountry(title) {
  const key = title.toLowerCase().trim();
  const aliasSlug = NAME_ALIASES[key] || toSlug(title);
  const name = bySlug.get(aliasSlug);
  if (name) return { slug: aliasSlug, name, matched: true };

  // Diplomatic missions listed on Hukoomi but outside UN-member filter
  if (aliasSlug === "kosovo") {
    return { slug: "kosovo", name: "Kosovo", matched: true };
  }
  if (aliasSlug === "palestine") {
    return { slug: "palestine", name: "Palestine", matched: true };
  }

  return { slug: aliasSlug, name: title, matched: false };
}

const cards = JSON.parse(
  fs.readFileSync(`${process.env.TEMP}/hk-embassy-cards.json`, "utf8")
);

const embassies = cards.map((text) => {
  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const title = lines[0];
  const phoneLine =
    lines.find((l) => /\+?974|\(\+974\)/.test(l)) ||
    lines.find((l, i) => lines[i - 1] === "call") ||
    "";
  const email = lines.find((l) => l.includes("@")) || "";
  const website = lines.find((l) => /^https?:\/\//i.test(l)) || "";
  const skip = new Set([
    title,
    "call",
    "mail",
    "language",
    "See Details",
    "bookmark",
    phoneLine,
    email,
    website,
  ]);
  const address = lines.find((l) => !skip.has(l)) || "";
  const country = resolveCountry(title);

  return {
    title,
    slug: country.slug,
    countryName: country.name,
    matched: country.matched,
    address,
    phone: normalizePhone(phoneLine),
    email: email.includes("@") ? email : "",
    website: /^https?:\/\//i.test(website) ? website : "",
    source: "https://hukoomi.gov.qa/en/directory?path=embassies",
  };
});

fs.mkdirSync(path.resolve("data"), { recursive: true });
fs.writeFileSync(
  path.resolve("data/hukoomi-embassies.json"),
  JSON.stringify(embassies, null, 2)
);

const unmatched = embassies.filter((e) => !e.matched);
console.log("total", embassies.length);
console.log("unmatched", unmatched.length);
for (const u of unmatched) console.log(" -", u.title, "=>", u.slug);
