const CANDIDATES = {
  algeria: ["Makam Echahid", "Martyrs' Memorial, Algiers", "Algiers"],
  belgium: ["Grand Place, Brussels", "Grand-Place"],
  brunei: ["Omar Ali Saifuddien Mosque", "Sultan Omar Ali Saifuddien Mosque"],
  "burkina-faso": ["Grande mosquée de Bobo-Dioulasso", "Bobo-Dioulasso"],
  chile: ["Torres del Paine", "Torres del Paine National Park"],
  djibouti: ["Lake Assal", "Lake Assal (Djibouti)"],
  "equatorial-guinea": ["Malabo", "Malabo Cathedral"],
  gabon: ["Libreville", "Loango National Park", "Gabon"],
  "guinea-bissau": ["Bissagos Islands", "Bubaque"],
  kazakhstan: ["Baiterek Tower", "Astana"],
  liberia: ["Monrovia", "Providence Island (Liberia)"],
  moldova: ["Orheiul Vechi", "Chișinău"],
  netherlands: ["Canals of Amsterdam", "Amsterdam"],
  niger: ["Agadez", "Grande Mosquée d'Agadez"],
  "republic-of-the-congo": ["Odzala-Kokoua National Park", "Brazzaville"],
  "saint-lucia": ["Pitons", "Pitons (Saint Lucia)"],
  samoa: ["To Sua", "Upolu"],
  seychelles: ["Anse Source d'Argent", "La Digue"],
  slovakia: ["Spiš Castle", "Bratislava Castle"],
  "south-sudan": ["Juba", "South Sudan"],
  tajikistan: ["Pamir Mountains", "Dushanbe"],
  thailand: ["Grand Palace, Bangkok", "Wat Phra Kaew"],
  "trinidad-and-tobago": ["Maracas Bay", "Port of Spain"],
  turkmenistan: ["Darvaza gas crater", "Ashgabat"],
  vietnam: ["Ha Long Bay", "Hạ Long Bay"],
};

async function wiki(title) {
  await new Promise((r) => setTimeout(r, 1100));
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
  if (!u || /Flag_of/i.test(u)) return null;
  return u;
}

for (const [slug, titles] of Object.entries(CANDIDATES)) {
  let found = null;
  for (const t of titles) {
    const u = await wiki(t);
    if (u === "RATE") {
      console.log(slug, "RATE LIMITED");
      break;
    }
    if (u) {
      found = u;
      console.log("OK", slug, t);
      break;
    }
  }
  if (!found) console.log("FAIL", slug);
}
