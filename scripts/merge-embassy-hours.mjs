import fs from "node:fs";
import path from "node:path";

const api = JSON.parse(
  fs.readFileSync(`${process.env.TEMP}/hk-embassies-api.json`, "utf8")
);
const items = api?.results?.items || [];
const existing = JSON.parse(
  fs.readFileSync(
    path.resolve("src/data/hukoomi-embassies.json"),
    "utf8"
  )
);

const DAY_ORDER = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

const DAY_LABEL = {
  sunday: "Sunday",
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
};

function parseTiming(raw) {
  if (!raw) return { hours: [], workingHours: "" };
  let data = raw;
  if (typeof raw === "string") {
    try {
      data = JSON.parse(raw);
    } catch {
      return { hours: [], workingHours: "" };
    }
  }

  const hours = [];
  for (const day of DAY_ORDER) {
    const slots = data[day];
    if (!Array.isArray(slots) || slots.length === 0) {
      hours.push(`${DAY_LABEL[day]}: Not listed`);
      continue;
    }
    const slot = slots[0] || {};
    const open = String(slot.open || "").trim();
    const close = String(slot.close || "").trim();
    if (!open || open.toLowerCase() === "closed") {
      hours.push(`${DAY_LABEL[day]}: Closed`);
    } else if (open === close) {
      // Hukoomi sometimes lists Thursday as 08:30 - 08:30
      hours.push(`${DAY_LABEL[day]}: ${open} - ${close}`);
    } else {
      hours.push(`${DAY_LABEL[day]}: ${open} - ${close}`);
    }
  }

  const openDays = hours.filter((h) => !h.includes("Closed") && !h.includes("Not listed"));
  const workingHours =
    openDays.length > 0
      ? openDays.join(" · ")
      : "Confirm opening hours with the mission before visiting";

  return { hours, workingHours, timingData: data };
}

function toSlug(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const NAME_ALIASES = {
  "brunei darussalam": "brunei",
  "czech republic": "czechia",
  "the netherlands": "netherlands",
  "the philippines": "philippines",
  "united states of america": "united-states",
  "united states": "united-states",
  turkey: "t-rkiye",
  türkiye: "t-rkiye",
  turkiye: "t-rkiye",
  kosovo: "kosovo",
  palestine: "palestine",
};

function resolveSlug(title) {
  const key = title.toLowerCase().trim();
  return NAME_ALIASES[key] || toSlug(title);
}

const bySlug = new Map();
for (const item of items) {
  const slug = resolveSlug(item.title);
  const timing = parseTiming(item.timing_data);
  bySlug.set(slug, {
    timingData: timing.timingData || null,
    hours: timing.hours,
    workingHours: timing.workingHours,
    latitude: item.latitude || null,
    longitude: item.longitude || null,
    description: item.description || "",
    mapUrl:
      item.latitude && item.longitude
        ? `https://www.google.com/maps?q=${item.latitude},${item.longitude}`
        : "",
  });
}

const merged = existing.map((entry) => {
  const extra = bySlug.get(entry.slug) || {};
  return {
    ...entry,
    hours: extra.hours || [],
    workingHours: extra.workingHours || "",
    timingData: extra.timingData || null,
    latitude: extra.latitude || null,
    longitude: extra.longitude || null,
    description: extra.description || "",
    mapUrl: extra.mapUrl || "",
  };
});

const withHours = merged.filter((e) => e.hours?.length > 0).length;
fs.writeFileSync(
  path.resolve("src/data/hukoomi-embassies.json"),
  JSON.stringify(merged, null, 2)
);
fs.writeFileSync(
  path.resolve("data/hukoomi-embassies.json"),
  JSON.stringify(merged, null, 2)
);

console.log("merged", merged.length, "withHours", withHours);
console.log(merged[0].hours);
console.log(merged.find((e) => e.slug === "india")?.hours || "no india");
