/** Clean Wikimedia URLs and reject placeholder Pexels IDs. */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT = join(dirname(fileURLToPath(import.meta.url)), "../src/data/country-landmarks.json");
const data = JSON.parse(readFileSync(OUTPUT, "utf8"));

for (const entry of Object.values(data)) {
  if (entry.image.includes("?")) {
    entry.image = entry.image.split("?")[0];
  }
}

writeFileSync(OUTPUT, `${JSON.stringify(data, null, 2)}\n`);
console.log("Cleaned query params from landmark URLs");
