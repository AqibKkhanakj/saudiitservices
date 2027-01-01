// Runs after `next build`: sets lang/dir on Arabic pages, adds Arabic hreflang
// to the matching English pages, and lists Arabic URLs in sitemap.xml.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pages = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? pages(join(dir, e.name)) : e.name === "index.html" ? [join(dir, e.name)] : []);

const urls = [];
for (const file of pages("out/ar")) {
  const html = readFileSync(file, "utf8");
  const fixed = html.replace('<html lang="en" dir="ltr"', '<html lang="ar" dir="rtl"');
  if (fixed === html) throw new Error(`lang not set: ${file}`);
  writeFileSync(file, fixed);
  const url = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
  if (!html.includes('content="noindex')) urls.push(url);
  const enFile = file.replace(join("out", "ar"), "out");
  if (!existsSync(enFile)) throw new Error(`no English page: ${enFile}`);
  const en = readFileSync(enFile, "utf8");
  if (!/<link rel="alternate" hreflang="ar"/i.test(en) && !en.includes('content="noindex'))
    writeFileSync(enFile, en.replace("</head>", `<link rel="alternate" hrefLang="ar" href="${url}"/></head>`));
}
const map = readFileSync("out/sitemap.xml", "utf8");
const add = urls.filter((u) => !map.includes(`<loc>${u}</loc>`)).map((u) => `<url><loc>${u}</loc></url>\n`).join("");
writeFileSync("out/sitemap.xml", map.replace("</urlset>", `${add}</urlset>`));
console.log(`Arabic pages ready: ${urls.length}`);
