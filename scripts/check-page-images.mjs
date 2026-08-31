const html = await (await fetch("http://localhost:3000/countries")).text();
const names = ["Bahrain", "Bangladesh", "Belgium", "Bhutan", "Ecuador", "Egypt"];

for (const name of names) {
  const idx = html.indexOf(`alt="${name}`);
  if (idx === -1) {
    console.log(name, "NOT IN HTML");
    continue;
  }
  const chunk = html.slice(idx, idx + 800);
  const src = chunk.match(/src="([^"]+)"/)?.[1];
  const srcSet = chunk.match(/srcset="([^"]+)"/)?.[1];
  console.log("\n", name);
  console.log(" src:", src?.slice(0, 100));
  if (src) {
    const r = await fetch(src.startsWith("/") ? `http://localhost:3000${src}` : src);
    console.log(" status:", r.status, r.headers.get("content-type"));
  }
}
