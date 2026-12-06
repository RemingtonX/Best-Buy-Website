// Fetches Best Buy open-box offers and writes deals.json for the web page.
// Runs in GitHub Actions (Node 20+, no dependencies).
// Env: BBY_API_KEY (required), ZIP (optional, overrides config.zip),
//      NTFY_TOPIC (optional, phone notifications through the free ntfy app).
import { readFile, writeFile } from "node:fs/promises";

const config = JSON.parse(await readFile(new URL("../config.json", import.meta.url), "utf8"));
const KEY = process.env.BBY_API_KEY;
const ZIP = (process.env.ZIP || config.zip || "").trim();
const NTFY = (process.env.NTFY_TOPIC || "").trim();
if (!KEY) { console.error("Missing BBY_API_KEY secret"); process.exit(1); }

const OUT = new URL("../deals.json", import.meta.url);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const usd = n => "$" + Number(n).toFixed(2).replace(/\.00$/, "");

// Best Buy allows about 5 requests per second; stay well under it.
let last = 0;
async function get(url, tries = 3) {
  const wait = last + 300 - Date.now();
  if (wait > 0) await sleep(wait);
  last = Date.now();
  const res = await fetch(url, { headers: { accept: "application/json" } });
  if ((res.status === 429 || res.status === 403) && tries > 1) { await sleep(2000); return get(url, tries - 1); }
  if (!res.ok) throw new Error(`${res.status} ${url.replace(KEY, "***")}`);
  return res.json();
}

// Remember when each offer was first seen, and which SKUs already had a store check.
let previous = {}, prevStores = {}, firstRun = true;
try {
  const old = JSON.parse(await readFile(OUT, "utf8"));
  firstRun = !(old.deals || []).length;
  for (const d of old.deals || []) {
    previous[d.id] = d.firstSeen;
    if (d.storesChecked) prevStores[d.sku] = d.stores;
  }
} catch {}

const now = new Date().toISOString();
const deals = [];
const seen = new Set();

for (const cat of config.categories) {
  let page = 1, totalPages = 1;
  do {
    const url = `https://api.bestbuy.com/beta/products/openBox(categoryId=${cat.id})?apiKey=${KEY}&pageSize=100&page=${page}`;
    let data;
    try { data = await get(url); } catch (e) { console.warn("skip", cat.name, e.message); break; }
    totalPages = data?.metadata?.page?.total || 1;
    for (const p of data.results || []) {
      for (const o of p.offers || []) {
        const price = o?.prices?.current, regular = p?.prices?.regular || o?.prices?.regular;
        if (!price || !regular) continue;
        const id = `${p.sku}-${o.condition}-${price}`;
        if (seen.has(id)) continue;
        seen.add(id);
        const sku = String(p.sku);
        deals.push({
          id, sku, category: cat.name,
          title: p?.names?.title || "Untitled",
          image: p?.images?.standard || "",
          condition: o.condition || "open-box",
          price, regular, newPrice: p?.prices?.current || regular,
          pctOff: Math.round((1 - price / regular) * 100),
          rating: p?.customerReviews?.averageScore ?? null,
          reviews: p?.customerReviews?.count ?? 0,
          url: p?.links?.web || `https://www.bestbuy.com/site/${sku}.p?skuId=${sku}`,
          firstSeen: previous[id] || now,
          stores: prevStores[sku] || [],
          storesChecked: sku in prevStores,
        });
      }
    }
    page++;
  } while (page <= Math.min(totalPages, config.maxPagesPerCategory));
}

// Nearby stores: Best Buy reports which stores carry the item, not which store
// holds the open-box unit, so this is a strong hint, not a promise.
// Only SKUs not checked before are looked up, so frequent runs stay cheap.
if (ZIP) {
  const toCheck = deals
    .filter(d => !d.storesChecked && d.pctOff >= config.minPercentOff)
    .sort((a, b) => b.firstSeen.localeCompare(a.firstSeen) || b.pctOff - a.pctOff)
    .slice(0, config.storeChecksPerRun);
  const bySku = {};
  for (const d of toCheck) {
    if (!(d.sku in bySku)) {
      try {
        const r = await get(`https://api.bestbuy.com/v1/products/${d.sku}/stores.json?postalCode=${ZIP}&apiKey=${KEY}`);
        bySku[d.sku] = (r.stores || [])
          .filter(s => (s.distance ?? 999) <= config.radiusMiles)
          .slice(0, 3)
          .map(s => ({ name: s.name, city: s.city, miles: s.distance != null ? Math.round(s.distance) : null }));
      } catch (e) { console.warn("store check failed", d.sku, e.message); continue; }
    }
    for (const x of deals) if (x.sku === d.sku) { x.stores = bySku[d.sku]; x.storesChecked = true; }
  }
}

// Phone notifications for offers that appeared this run (skipped on the first run).
if (NTFY && !firstRun) {
  const fresh = deals
    .filter(d => d.firstSeen === now && d.pctOff >= config.minPercentOff &&
      (!config.notifyNearOnly || !ZIP || d.stores.length))
    .sort((a, b) => b.pctOff - a.pctOff);
  const max = config.maxNotificationsPerRun;
  for (const d of fresh.slice(0, max)) {
    const where = d.stores[0] ? ` · ${d.stores[0].city || d.stores[0].name}` : "";
    await fetch(`https://ntfy.sh/${encodeURIComponent(NTFY)}`, {
      method: "POST",
      body: `${usd(d.price)} (was ${usd(d.regular)}, ${d.pctOff}% off) · ${d.condition}${where}`,
      headers: { Title: d.title.slice(0, 120), Click: d.url, Tags: "package", ...(d.image ? { Attach: d.image } : {}) },
    }).catch(e => console.warn("notify failed", e.message));
    await sleep(500);
  }
  if (fresh.length > max) {
    await fetch(`https://ntfy.sh/${encodeURIComponent(NTFY)}`, {
      method: "POST",
      body: `${fresh.length - max} more new open-box deals. Open the deals page to see them all.`,
      headers: { Title: "More open-box deals", ...(config.pageUrl ? { Click: config.pageUrl } : {}) },
    }).catch(() => {});
  }
  console.log(`Notified ${Math.min(fresh.length, max)} of ${fresh.length} new deals`);
}

deals.sort((a, b) => b.firstSeen.localeCompare(a.firstSeen) || b.pctOff - a.pctOff);
await writeFile(OUT, JSON.stringify({ updated: now, zip: ZIP, radiusMiles: config.radiusMiles, deals }));
console.log(`Wrote ${deals.length} deals`);
