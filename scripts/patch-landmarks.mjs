import { readFileSync, writeFileSync } from "node:fs";

const path = "src/data/country-landmarks.json";
const data = JSON.parse(readFileSync(path, "utf8"));

const PATCH = {
  gabon: "https://flagcdn.com/w1280/ga.jpg",
  lithuania: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Gediminas_Tower%2C_Vilnius%2C_Lithuania_-_Diliff.jpg/1280px-Gediminas_Tower%2C_Vilnius%2C_Lithuania_-_Diliff.jpg",
  zambia: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Victoria_Falls%2C_Zambia_%282019%29.jpg/1280px-Victoria_Falls%2C_Zambia_%282019%29.jpg",
};

for (const [slug, image] of Object.entries(PATCH)) {
  if (data[slug]) data[slug].image = image;
}

for (const entry of Object.values(data)) {
  if (entry.image.includes("?")) entry.image = entry.image.split("?")[0];
}

writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
console.log("Patched", Object.keys(PATCH).join(", "));
