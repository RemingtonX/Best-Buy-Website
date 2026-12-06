// Downloads Milwaukee's official product photo for each tool into img/<model>.jpg
// so the site serves them itself. Runs in GitHub Actions (see .github/workflows/images.yml).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const src = readFileSync("tools.js", "utf8");
const block = src.match(/const IMG = \{([\s\S]*?)\};/)[1];
const IMG = Object.fromEntries([...block.matchAll(/"([^"]+)":"([^"]+)"/g)].map(m => [m[1], m[2]]));
let ok = 0, fail = [];
for (const [model, part] of Object.entries(IMG)) {
  const out = `img/${model}.jpg`;
  if (existsSync(out)) { ok++; continue; }
  const url = `https://www.milwaukeetool.com/--/web-images/sc/${part}&lang=en&w=300&h=300`;
  try {
    let r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1", "Accept": "image/*" } });
    if (!r.ok || !(r.headers.get("content-type") || "").startsWith("image/")) {
      r = await fetch(url.replace("&w=300&h=300", "&w=200&h=200"), { headers: { "User-Agent": "Mozilla/5.0", "Accept": "image/*" } });
    }
    const type = r.headers.get("content-type") || "";
    if (!r.ok || !type.startsWith("image/")) throw new Error(`${r.status} ${type}`);
    writeFileSync(out, Buffer.from(await r.arrayBuffer()));
    ok++;
  } catch (e) { fail.push(`${model}: ${e.message}`); }
  await new Promise(r => setTimeout(r, 300));
}
console.log(`saved ${ok} of ${Object.keys(IMG).length}`);
if (fail.length) console.log("failed:\n" + fail.join("\n"));
