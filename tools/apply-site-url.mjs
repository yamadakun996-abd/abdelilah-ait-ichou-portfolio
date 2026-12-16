// Usage : node tools/apply-site-url.mjs https://votre-domaine[/chemin]
// Injecte canonical, og:url, og:image, twitter:image (absolus), génère sitemap.xml et référence-le dans robots.txt.
import { readFileSync, writeFileSync } from "node:fs";
const url = (process.argv[2] || "").replace(/\/+$/, "");
if (!/^https:\/\/[^/\s]+/.test(url)) { console.error("Donnez une URL https valide, ex. https://exemple.com"); process.exit(1); }
let h = readFileSync("index.html", "utf8");
const block = `<!-- SITE-URL:BEGIN -->
<link rel="canonical" href="${url}/">
<meta property="og:url" content="${url}/">
<meta property="og:image" content="${url}/assets/images/og-image.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Abdelilah Ait Ichou — Développeur web Full-Stack">
<meta name="twitter:image" content="${url}/assets/images/og-image.png">
<!-- SITE-URL:END -->`;
h = h.replace(/<!-- SITE-URL:BEGIN -->[\s\S]*?<!-- SITE-URL:END -->/, block).replace('name="twitter:card" content="summary"', 'name="twitter:card" content="summary_large_image"');
writeFileSync("index.html", h);
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>\n`);
let r = readFileSync("robots.txt", "utf8").replace(/^Sitemap:.*\n?/gm, "");
writeFileSync("robots.txt", r.replace(/\n*$/, "\n") + `Sitemap: ${url}/sitemap.xml\n`);
console.log("OK :", url);
