#!/usr/bin/env node
/**
 * Sync Code Currents newsletter editions from the public LinkedIn newsletter page.
 *
 *   npm run sync:newsletter
 *
 * - Reads https://www.linkedin.com/newsletters/<id>/ (public, no login).
 * - Adds editions that aren't in src/content/newsletter.json yet.
 * - Downloads cover images to public/images/newsletter/ so the site doesn't hotlink LinkedIn.
 * - Never overwrites fields you've edited by hand (e.g. a full title or a date).
 *
 * LinkedIn only shows the most recent editions publicly, so older ones must be added by hand
 * (or from your LinkedIn data export, which includes every article).
 */
import fs from "node:fs";
import path from "node:path";

const NEWSLETTER_ID = "7316211411997650946";
const PAGE = `https://www.linkedin.com/newsletters/${NEWSLETTER_ID}/`;
const ROOT = process.cwd();
const DATA = path.join(ROOT, "src", "content", "newsletter.json");
const IMG_DIR = path.join(ROOT, "public", "images", "newsletter");
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";

const decode = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();

const MONTHS = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
const isoDate = (d) => {
  const m = d?.match(/^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/);
  return m ? `${m[3]}-${MONTHS[m[1]]}-${m[2].padStart(2, "0")}` : undefined;
};
const slugOf = (url) => url.replace(/\/$/, "").split("/").pop();

function parse(html) {
  const found = new Map();

  // Recent editions, shown as shared posts with a "Published on <date>" line above each.
  const share = /<img[^>]+data-delayed-url="([^"]+)"[^>]*>\s*<section class="share-article__content">[\s\S]*?share-article__title-link" href="([^"?]+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g;
  for (const m of html.matchAll(share)) {
    const before = html.slice(0, m.index);
    const dates = [...before.matchAll(/Published on ([A-Z][a-z]{2} \d{1,2}, \d{4})/g)];
    const date = dates.length ? dates[dates.length - 1][1] : undefined;
    found.set(m[2], { url: m[2], title: decode(m[3]), publishedAt: isoDate(date), cover: decode(m[1]) });
  }

  // Older editions, shown as cards without dates.
  // Attribute order varies, so match the whole <a> tag and inspect its attributes.
  for (const m of html.matchAll(/<a\s([^>]*)>([\s\S]*?)<\/a>/g)) {
    const attrs = m[1];
    const url = attrs.match(/href="(https:\/\/www\.linkedin\.com\/pulse\/[^"?]+)/)?.[1];
    if (!url || !/class="[^"]*\bbase-card\b/.test(attrs) || found.has(url)) continue;
    const title = m[2].match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1];
    const img = m[2].match(/data-delayed-url="([^"]+)"/)?.[1];
    if (title) found.set(url, { url, title: decode(title), cover: img && decode(img) });
  }
  return [...found.values()];
}

async function download(url, file) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} for cover`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

const res = await fetch(PAGE, { headers: { "User-Agent": UA, "Accept-Language": "en" } });
if (!res.ok) {
  console.error(`LinkedIn returned ${res.status}. Try again later; nothing was changed.`);
  process.exit(1);
}
const scraped = parse(await res.text());
if (!scraped.length) {
  console.error("No editions found on the page (LinkedIn may have changed its markup). Nothing was changed.");
  process.exit(1);
}

const existing = fs.existsSync(DATA) ? JSON.parse(fs.readFileSync(DATA, "utf8")) : [];
const byUrl = new Map(existing.map((e) => [e.url, e]));
fs.mkdirSync(IMG_DIR, { recursive: true });

let added = 0;
for (const s of scraped) {
  const slug = slugOf(s.url);
  const cur = byUrl.get(s.url) ?? { url: s.url };
  const edition = Number(s.title.match(/#(\d+)/)?.[1]) || undefined;
  if (!byUrl.has(s.url)) added++;

  const coverFile = `/images/newsletter/${slug}.jpg`;
  if (s.cover && !fs.existsSync(path.join(ROOT, "public", coverFile))) {
    try {
      await download(s.cover, path.join(ROOT, "public", coverFile));
    } catch (e) {
      console.warn(`  cover not downloaded for ${slug}: ${e.message}`);
    }
  }

  byUrl.set(s.url, {
    // Hand edits win: only fill fields that are missing.
    edition: cur.edition ?? edition,
    title: cur.title ?? s.title,
    publishedAt: cur.publishedAt ?? s.publishedAt,
    url: s.url,
    cover: cur.cover ?? (fs.existsSync(path.join(ROOT, "public", coverFile)) ? coverFile : undefined),
    ...cur,
  });
}

const all = [...byUrl.values()].sort((a, b) => (b.edition ?? 0) - (a.edition ?? 0) || String(b.publishedAt).localeCompare(String(a.publishedAt)));
fs.writeFileSync(DATA, JSON.stringify(all, null, 2) + "\n");
console.log(`Found ${scraped.length} editions on LinkedIn, ${added} new. ${all.length} total in src/content/newsletter.json`);
for (const e of all) console.log(`  #${e.edition ?? "?"}  ${e.publishedAt ?? "(no date)"}  ${e.title}`);
