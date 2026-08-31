/** Find landmark images via Wikimedia Commons search */
const QUERIES = {
  algeria: "Martyrs Memorial Algiers",
  "equatorial-guinea": "Malabo Cathedral",
  kazakhstan: "Baiterek Tower Astana",
  "republic-of-the-congo": "Odzala Kokoua National Park",
  samoa: "To Sua Ocean Trench Samoa",
  slovakia: "Spis Castle Slovakia",
};

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function commonsSearch(query) {
  await sleep(2000);
  const q = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: query,
    gsrlimit: "5",
    gsnamespace: "6",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "1200",
    format: "json",
    origin: "*",
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${q}`);
  const j = await res.json();
  const pages = j.query?.pages ?? {};
  for (const p of Object.values(pages)) {
    const url = p.imageinfo?.[0]?.thumburl?.split("?")[0] ?? p.imageinfo?.[0]?.url?.split("?")[0];
    if (!url) continue;
    if (/Flag_of|\.svg|map\.png|logo|icon/i.test(url)) continue;
    if (!/\.(jpg|jpeg|png|webp)/i.test(url)) continue;
    return { title: p.title, url };
  }
  return null;
}

for (const [slug, query] of Object.entries(QUERIES)) {
  const r = await commonsSearch(query);
  console.log(slug, r ? r.url : "FAIL", r?.title ?? "");
}
