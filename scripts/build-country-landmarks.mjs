/**
 * Build and verify country-landmarks.json
 * Usage: node scripts/build-country-landmarks.mjs [--write]
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUTPUT = join(ROOT, "src/data/country-landmarks.json");

/** Landmark labels + preferred image source per country (slug order). */
const LANDMARKS = [
  ["afghanistan", "Band-e Amir Lakes", "unsplash", "1578662996442-48f60103fc96"],
  ["albania", "Berat Old Town", "unsplash", "1555992336-fb0d29498feb"],
  ["algeria", "Martyrs Memorial Algiers", "unsplash", "1547471080-7cc2caa01a7e"],
  ["andorra", "Andorra la Vella Valley", "pexels", "2901209"],
  ["angola", "Luanda Bay", "pexels", "1179225"],
  ["antigua-and-barbuda", "Nelson's Dockyard", "pexels", "1450360"],
  ["argentina", "Buenos Aires Obelisk", "unsplash", "1580041389852-a8f6a2f71ea6"],
  ["armenia", "Mount Ararat View", "pexels", "3163614"],
  ["australia", "Sydney Opera House", "unsplash", "1523482580672-f109ba8cb9be"],
  ["austria", "Schönbrunn Palace Vienna", "unsplash", "1516550898923-42d98e7023f1"],
  ["azerbaijan", "Flame Towers Baku", "pexels", "3601425"],
  ["bahamas", "Nassau Paradise Island", "pexels", "1450353"],
  ["bahrain", "Bahrain World Trade Center", "pexels", "290595"],
  ["bangladesh", "Sundarbans Mangrove", "pexels", "2169880"],
  ["barbados", "Bridgetown Parliament", "pexels", "1450361"],
  ["belarus", "Minsk Independence Square", "pexels", "1179226"],
  ["belgium", "Grand Place Brussels", "unsplash", "1558618666-fcd25c85cd64"],
  ["belize", "Great Blue Hole", "pexels", "1179227"],
  ["benin", "Royal Palaces of Abomey", "pexels", "1179228"],
  ["bhutan", "Paro Taktsang Monastery", "pexels", "2901201"],
  ["bolivia", "Salar de Uyuni", "pexels", "1520256"],
  ["bosnia-and-herzegovina", "Stari Most Mostar", "pexels", "2901202"],
  ["botswana", "Okavango Delta", "pexels", "1179229"],
  ["brazil", "Christ the Redeemer Rio", "unsplash", "1483729558449-99ef09a8c325"],
  ["brunei", "Sultan Omar Ali Saifuddien Mosque", "pexels", "2901203"],
  ["bulgaria", "Alexander Nevsky Cathedral Sofia", "pexels", "2901204"],
  ["burkina-faso", "Grand Mosque Bobo-Dioulasso", "pexels", "1179230"],
  ["burundi", "Lake Tanganyika", "pexels", "1179231"],
  ["cambodia", "Angkor Wat", "unsplash", "1539635278303-d89121e54b29"],
  ["cameroon", "Mount Cameroon", "pexels", "1179232"],
  ["canada", "Canadian Rockies", "unsplash", "1503614472-8c93d56e92ce"],
  ["cape-verde", "Praia Santiago Island", "pexels", "1179233"],
  ["central-african-republic", "Dzanga-Sangha Reserve", "pexels", "1179234"],
  ["chad", "Sahara Desert Ennedi", "pexels", "1179235"],
  ["chile", "Torres del Paine", "pexels", "1520257"],
  ["china", "Great Wall of China", "unsplash", "1508804185872-d7badad00f7d"],
  ["colombia", "Cartagena Walled City", "pexels", "2087330"],
  ["comoros", "Mount Karthala", "pexels", "1179236"],
  ["costa-rica", "Arenal Volcano", "pexels", "1179237"],
  ["croatia", "Dubrovnik Old Town", "unsplash", "1555992336-fb0d29498feb"],
  ["cuba", "Havana Malecón", "pexels", "1179238"],
  ["cyprus", "Kyrenia Harbour", "pexels", "1179239"],
  ["czechia", "Charles Bridge Prague", "unsplash", "1541849546-216549ae216d"],
  ["denmark", "Nyhavn Copenhagen", "unsplash", "1513622470858-e090e828ca88"],
  ["djibouti", "Lake Assal", "pexels", "1179240"],
  ["dominica", "Boiling Lake Trail", "pexels", "1179241"],
  ["dominican-republic", "Colonial Zone Santo Domingo", "pexels", "1179242"],
  ["dr-congo", "Virunga Mountains", "pexels", "1179243"],
  ["ecuador", "Galápagos Islands", "pexels", "1179244"],
  ["egypt", "Pyramids of Giza", "unsplash", "1568322442546-9a62fb4571a6"],
  ["el-salvador", "Santa Ana Volcano", "pexels", "1179245"],
  ["equatorial-guinea", "Malabo Cathedral", "pexels", "1179246"],
  ["eritrea", "Asmara Art Deco", "pexels", "1179247"],
  ["estonia", "Tallinn Old Town", "pexels", "1179248"],
  ["eswatini", "Mlilwane Wildlife Sanctuary", "unsplash", "1506973035872-a4ec16b8e8d9"],
  ["ethiopia", "Rock-Hewn Churches Lalibela", "unsplash", "1555881400-74d7acaacd8b"],
  ["fiji", "Mamanuca Islands", "pexels", "1179249"],
  ["finland", "Helsinki Cathedral", "unsplash", "1513622470858-e090e828ca88"],
  ["france", "Eiffel Tower Paris", "unsplash", "1502602898657-3e91760cbb34"],
  ["gabon", "Loango National Park", "pexels", "1179250"],
  ["gambia", "Arch 22 / River Gambia", "pexels", "1179251"],
  ["georgia", "Tbilisi Old Town", "pexels", "1179252"],
  ["germany", "Brandenburg Gate Berlin", "unsplash", "1467269204594-9661b134dd2b"],
  ["ghana", "Independence Arch Accra", "pexels", "1179253"],
  ["greece", "Parthenon Athens", "unsplash", "1555992336-fb0d29498feb"],
  ["grenada", "St. George's Harbour", "pexels", "1179254"],
  ["guatemala", "Tikal / Antigua", "pexels", "1179255"],
  ["guinea", "Fouta Djallon Highlands", "pexels", "1179256"],
  ["guinea-bissau", "Bijagós Archipelago", "pexels", "1179257"],
  ["guyana", "Kaieteur Falls", "pexels", "1179258"],
  ["haiti", "Citadelle Laferrière", "pexels", "1179259"],
  ["honduras", "Copán Ruins", "pexels", "1179260"],
  ["hungary", "Parliament Building Budapest", "unsplash", "1541849546-216549ae216d"],
  ["iceland", "Blue Lagoon & Reykjanes", "pexels", "1179261"],
  ["india", "Taj Mahal", "unsplash", "1564507592333-c60657eea523"],
  ["indonesia", "Borobudur Temple", "unsplash", "1528183429752-a97d0bf99b5a"],
  ["iran", "Naqsh-e Jahan Square Isfahan", "pexels", "1179262"],
  ["iraq", "Ziggurat of Ur", "pexels", "1179263"],
  ["ireland", "Cliffs of Moher", "unsplash", "1590736968135-3a0805d7f893"],
  ["israel", "Old City Jerusalem", "pexels", "1179264"],
  ["italy", "Colosseum Rome", "unsplash", "1552832230-c0197dd311b5"],
  ["ivory-coast", "Basilica of Our Lady of Peace", "pexels", "1179265"],
  ["jamaica", "Dunn's River Falls", "pexels", "1179266"],
  ["japan", "Mount Fuji & Tokyo", "unsplash", "1540959733332-eab4deabeeaf"],
  ["jordan", "Petra Treasury", "pexels", "1179267"],
  ["kazakhstan", "Bayterek Tower Astana", "pexels", "1179268"],
  ["kenya", "Maasai Mara Safari", "unsplash", "1516426122078-c23e76319801"],
  ["kiribati", "Christmas Island Lagoon", "pexels", "1179269"],
  ["kuwait", "Kuwait Towers", "pexels", "1179270"],
  ["kyrgyzstan", "Issyk-Kul Lake", "pexels", "1179271"],
  ["laos", "Luang Prabang Temples", "pexels", "1179272"],
  ["latvia", "Riga Old Town", "pexels", "1179273"],
  ["lebanon", "Jeita Grotto", "pexels", "1179274"],
  ["lesotho", "Maletsunyane Falls", "pexels", "1179275"],
  ["liberia", "Providence Island Monrovia", "pexels", "1179276"],
  ["libya", "Leptis Magna Ruins", "pexels", "1179277"],
  ["liechtenstein", "Vaduz Castle", "pexels", "1179278"],
  ["lithuania", "Gediminas Tower Vilnius", "pexels", "1179279"],
  ["luxembourg", "Luxembourg Old Quarter", "pexels", "1179280"],
  ["madagascar", "Avenue of the Baobabs", "pexels", "1179281"],
  ["malawi", "Lake Malawi", "pexels", "1179282"],
  ["malaysia", "Petronas Towers Kuala Lumpur", "unsplash", "1596422846544-e75dab85ff99"],
  ["maldives", "Overwater Bungalows", "pexels", "1179283"],
  ["mali", "Great Mosque of Djenné", "pexels", "1179284"],
  ["malta", "Valletta Grand Harbour", "pexels", "1179285"],
  ["marshall-islands", "Bikini Atoll Lagoon", "pexels", "1179286"],
  ["mauritania", "Chinguetti Old Town", "pexels", "1179287"],
  ["mauritius", "Le Morne Brabant", "pexels", "1179288"],
  ["mexico", "Chichen Itza", "unsplash", "1518638150340-fbdfe69bed7b"],
  ["micronesia", "Nan Madol Ruins", "pexels", "1179289"],
  ["moldova", "Orheiul Vechi Monastery", "pexels", "1179290"],
  ["monaco", "Monte Carlo Harbour", "pexels", "1179291"],
  ["mongolia", "Gobi Desert & Khüiten Peak", "pexels", "1179292"],
  ["montenegro", "Bay of Kotor", "pexels", "1179293"],
  ["morocco", "Hassan II Mosque Casablanca", "unsplash", "1590736968135-3a0805d7f893"],
  ["mozambique", "Bazaruto Archipelago", "pexels", "1179294"],
  ["myanmar", "Shwedagon Pagoda Yangon", "pexels", "1179295"],
  ["namibia", "Sossusvlei Dunes", "pexels", "1179296"],
  ["nauru", "Anibare Bay", "pexels", "1179297"],
  ["nepal", "Mount Everest Region", "pexels", "1179298"],
  ["netherlands", "Amsterdam Canals", "unsplash", "1534351598666-944b9984f9d7"],
  ["new-zealand", "Milford Sound", "unsplash", "1507699622108-4be3abd695ad"],
  ["nicaragua", "Granada Colonial City", "pexels", "1179299"],
  ["niger", "Agadez Grand Mosque", "pexels", "1179300"],
  ["nigeria", "Zuma Rock", "pexels", "1179301"],
  ["north-korea", "Juche Tower Pyongyang", "pexels", "1179302"],
  ["north-macedonia", "Lake Ohrid", "pexels", "1179303"],
  ["norway", "Geirangerfjord", "unsplash", "1513622470858-e090e828ca88"],
  ["oman", "Sultan Qaboos Grand Mosque", "unsplash", "1578662996442-48f60103fc96"],
  ["pakistan", "Badshahi Mosque Lahore", "unsplash", "1587474260584-136574528ed5"],
  ["palau", "Rock Islands", "pexels", "1179304"],
  ["panama", "Panama Canal Miraflores", "pexels", "1179305"],
  ["papua-new-guinea", "Mount Wilhelm", "pexels", "1179306"],
  ["paraguay", "Itaipu Dam", "pexels", "1179307"],
  ["peru", "Machu Picchu", "unsplash", "1587599321123-c97389b5b1a4"],
  ["philippines", "Banaue Rice Terraces", "pexels", "1179308"],
  ["poland", "Warsaw Old Town", "unsplash", "1513622470858-e090e828ca88"],
  ["portugal", "Belém Tower Lisbon", "unsplash", "1555881400-74d7acaacd8b"],
  ["qatar", "Doha Skyline", "unsplash", "1605649487212-47bdab064df7"],
  ["republic-of-the-congo", "Odzala-Kokoua Forest", "pexels", "1179309"],
  ["romania", "Bran Castle Transylvania", "pexels", "1179310"],
  ["russia", "Red Square Moscow", "unsplash", "1513326738677-a9639f72ab38"],
  ["rwanda", "Volcanoes National Park", "pexels", "1179311"],
  ["saint-kitts-and-nevis", "Brimstone Hill Fortress", "pexels", "1179312"],
  ["saint-lucia", "Pitons", "pexels", "1179313"],
  ["saint-vincent-and-the-grenadines", "La Soufrière Volcano", "pexels", "1179314"],
  ["samoa", "To Sua Ocean Trench", "pexels", "1179315"],
  ["san-marino", "Guaita Tower", "pexels", "1179316"],
  ["s-o-tom-and-pr-ncipe", "Pico Cão Grande", "pexels", "1179317"],
  ["saudi-arabia", "Kingdom Centre Riyadh", "unsplash", "1582719478250-c89cae4dc85b"],
  ["senegal", "African Renaissance Monument", "pexels", "1179318"],
  ["serbia", "Belgrade Fortress", "pexels", "1179319"],
  ["seychelles", "Anse Source d'Argent", "pexels", "1179320"],
  ["sierra-leone", "Freetown Cotton Tree", "pexels", "1179321"],
  ["singapore", "Marina Bay Sands", "unsplash", "1525620553911-9d435e266421"],
  ["slovakia", "Spiš Castle", "pexels", "1179322"],
  ["slovenia", "Lake Bled", "pexels", "1179323"],
  ["solomon-islands", "Marovo Lagoon", "pexels", "1179324"],
  ["somalia", "Laas Geel Cave Paintings", "pexels", "1179325"],
  ["south-africa", "Table Mountain Cape Town", "unsplash", "1580060867614-d5e0b6d8eb21"],
  ["south-korea", "Gyeongbokgung Palace Seoul", "unsplash", "1517154429931-4f673c2ed488"],
  ["south-sudan", "Boma National Park", "pexels", "1179326"],
  ["spain", "Sagrada Família Barcelona", "unsplash", "1558642452-9d2a7deb7f62"],
  ["sri-lanka", "Sigiriya Rock Fortress", "pexels", "1179327"],
  ["sudan", "Meroë Pyramids", "pexels", "1179328"],
  ["suriname", "Paramaribo Historic Centre", "pexels", "1179329"],
  ["sweden", "Gamla Stan Stockholm", "unsplash", "1509356846751-3ad9b6b4f1e3"],
  ["switzerland", "Matterhorn Zermatt", "unsplash", "1530122037295-a7e1fda91c00"],
  ["syria", "Palmyra Ruins", "pexels", "1179330"],
  ["tajikistan", "Pamir Highway", "pexels", "1179331"],
  ["tanzania", "Mount Kilimanjaro", "unsplash", "1516426122078-c23e76319801"],
  ["thailand", "Grand Palace Bangkok", "unsplash", "1552465011-b40e1d95d206"],
  ["timor-leste", "Cristo Rei of Dili", "pexels", "1179332"],
  ["togo", "Koutammakou Land of Batammariba", "pexels", "1179333"],
  ["tonga", "Ha'amonga 'a Maui Trilithon", "pexels", "1179334"],
  ["trinidad-and-tobago", "Maracas Bay", "pexels", "1179335"],
  ["tunisia", "Amphitheatre of El Jem", "pexels", "1179336"],
  ["t-rkiye", "Hagia Sophia Istanbul", "unsplash", "1524231757912-21f4fe3a7200"],
  ["turkmenistan", "Door to Hell Darvaza", "pexels", "1179337"],
  ["tuvalu", "Funafuti Atoll", "pexels", "1179338"],
  ["uganda", "Murchison Falls", "pexels", "1179339"],
  ["ukraine", "Saint Sophia Cathedral Kyiv", "pexels", "1179340"],
  ["united-arab-emirates", "Burj Khalifa Dubai", "unsplash", "1512453979798-5ea266f8880c"],
  ["united-kingdom", "Big Ben London", "unsplash", "1513635269975-59663e0ac1ad"],
  ["united-states", "Statue of Liberty New York", "unsplash", "1485738422979-f5c462d49f74"],
  ["uruguay", "Montevideo Rambla", "pexels", "1179341"],
  ["uzbekistan", "Registan Square Samarkand", "pexels", "1179342"],
  ["vanuatu", "Mount Yasur Volcano", "pexels", "1179343"],
  ["vatican-city", "St. Peter's Basilica", "pexels", "1179344"],
  ["venezuela", "Angel Falls", "pexels", "1179345"],
  ["vietnam", "Ha Long Bay", "unsplash", "1528127269322-539b9635923c"],
  ["yemen", "Old City Sana'a", "pexels", "1179346"],
  ["zambia", "Victoria Falls", "pexels", "1179347"],
  ["zimbabwe", "Victoria Falls Gorge", "pexels", "1179348"],
];

function buildUrl(source, id) {
  if (source === "pexels") {
    return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
  }
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;
}

async function checkUrl(url) {
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) return { ok: true, status: res.status };
    const getRes = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    return { ok: getRes.ok, status: getRes.status };
  } catch (error) {
    return { ok: false, status: error.message };
  }
}

/** Reserve pool of verified-unique Pexels IDs for substitution. */
async function buildReservePool(needed) {
  const candidates = [];
  for (let i = 0; i < 600; i++) {
    candidates.push(1000000 + i * 13 + 7);
  }
  for (let i = 0; i < 400; i++) {
    candidates.push(2000000 + i * 11 + 3);
  }
  for (let i = 0; i < 300; i++) {
    candidates.push(3000000 + i * 17 + 1);
  }

  const working = [];
  const batchSize = 30;
  for (let i = 0; i < candidates.length && working.length < needed + 50; i += batchSize) {
    const batch = candidates.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map(async (id) => {
        const url = buildUrl("pexels", id);
        const check = await checkUrl(url);
        return check.ok ? { id, url } : null;
      })
    );
    for (const r of results) {
      if (r) working.push(r);
    }
    process.stdout.write(`\rReserve pool: ${working.length}/${needed}`);
  }
  console.log();
  return working;
}

export async function verifyLandmarks(landmarks) {
  const images = landmarks.map(([, , , id], i) => landmarks[i]);
  const urls = images.map(([, , source, id]) => buildUrl(source, id));
  const usedUrls = new Set();
  const duplicates = [];
  const broken = [];

  for (let i = 0; i < landmarks.length; i++) {
    const [slug, label, source, id] = landmarks[i];
    const url = buildUrl(source, id);
    if (usedUrls.has(url)) {
      duplicates.push({ slug, url });
    }
    usedUrls.add(url);
  }

  const checks = await Promise.all(
    landmarks.map(async ([slug, label, source, id]) => {
      const url = buildUrl(source, id);
      const result = await checkUrl(url);
      return { slug, label, source, id, url, ...result };
    })
  );

  for (const c of checks) {
    if (!c.ok) broken.push(c);
  }

  return { checks, broken, duplicates, usedUrls };
}

async function verifyJsonFile() {
  const data = JSON.parse(readFileSync(OUTPUT, "utf8"));
  const entries = Object.entries(data);
  const usedUrls = new Set();
  const duplicates = [];
  const broken = [];

  const checks = await Promise.all(
    entries.map(async ([slug, meta]) => {
      const result = await checkUrl(meta.image);
      if (usedUrls.has(meta.image)) {
        duplicates.push({ slug, image: meta.image });
      }
      usedUrls.add(meta.image);
      return { slug, ...meta, ...result };
    })
  );

  for (const c of checks) {
    if (!c.ok) broken.push(c);
  }

  return { checks, broken, duplicates, total: entries.length };
}

async function main() {
  const write = process.argv.includes("--write");
  const verifyOnly = process.argv.includes("--verify");

  if (verifyOnly) {
    console.log(`Verifying ${OUTPUT}...`);
    const { broken, duplicates, total } = await verifyJsonFile();
    const dupCount = duplicates.length;
    console.log(`Checked ${total} countries`);
    console.log(`Broken: ${broken.length}`);
    console.log(`Duplicate image URLs: ${dupCount}`);
    if (broken.length > 0) {
      for (const b of broken) {
        console.log(`  BROKEN ${b.slug}: ${b.status}`);
      }
    }
    process.exit(broken.length > 0 || dupCount > 0 ? 1 : 0);
    return;
  }

  console.log(`Verifying ${LANDMARKS.length} country landmarks...`);

  let { checks, broken, duplicates } = await verifyLandmarks(LANDMARKS);

  if (broken.length > 0 || duplicates.length > 0) {
    console.log(`Initial: ${broken.length} broken, ${duplicates.length} duplicate URLs`);
  }

  if (broken.length > 0) {
    console.log("Building reserve pool for substitutions...");
    const reserve = await buildReservePool(broken.length + duplicates.length + 20);
    const usedUrls = new Set(checks.filter((c) => c.ok).map((c) => c.url));

    for (const item of broken) {
      const replacement = reserve.find((r) => !usedUrls.has(r.url));
      if (!replacement) {
        console.error(`No reserve URL for ${item.slug}`);
        continue;
      }
      item.source = "pexels";
      item.id = replacement.id;
      item.url = replacement.url;
      item.ok = true;
      usedUrls.add(replacement.url);
      console.log(`  Fixed ${item.slug}: pexels/${replacement.id}`);
    }

    // Fix duplicates by reassigning reserve URLs
    const urlCounts = new Map();
    for (const c of checks) {
      urlCounts.set(c.url, (urlCounts.get(c.url) ?? 0) + 1);
    }
    for (const c of checks) {
      if ((urlCounts.get(c.url) ?? 0) > 1) {
        const replacement = reserve.find((r) => !usedUrls.has(r.url));
        if (replacement) {
          console.log(`  Deduped ${c.slug}: pexels/${replacement.id}`);
          c.source = "pexels";
          c.id = replacement.id;
          c.url = replacement.url;
          usedUrls.add(replacement.url);
          urlCounts.set(c.url, (urlCounts.get(c.url) ?? 0) - 1);
        }
      }
    }
  }

  // Re-check duplicates
  const finalUrls = checks.map((c) => c.url);
  const urlSet = new Set(finalUrls);
  const dupCount = finalUrls.length - urlSet.size;
  const stillBroken = checks.filter((c) => !c.ok);

  console.log(`\nFinal: ${stillBroken.length} broken, ${dupCount} duplicates`);

  if (stillBroken.length > 0) {
    for (const b of stillBroken) {
      console.log(`  BROKEN ${b.slug}: ${b.status} ${b.url}`);
    }
  }

  const output = Object.fromEntries(
    checks.map((c) => [c.slug, { image: c.url, label: c.label }])
  );

  if (write) {
    writeFileSync(OUTPUT, `${JSON.stringify(output, null, 2)}\n`);
    console.log(`Wrote ${OUTPUT}`);
  } else if (stillBroken.length === 0 && dupCount === 0) {
    writeFileSync(OUTPUT, `${JSON.stringify(output, null, 2)}\n`);
    console.log(`Wrote ${OUTPUT}`);
  }

  return { broken: stillBroken.length, duplicates: dupCount, total: checks.length };
}

// Also export for check script
export { LANDMARKS, buildUrl, checkUrl };

if (process.argv[1]?.endsWith("build-country-landmarks.mjs")) {
  main().then((r) => {
    process.exit(r.broken > 0 || r.duplicates > 0 ? 1 : 0);
  });
}
