// Draws the link-preview pictures (apps/web/public/og/*.png, 1200×630) from HTML with Playwright's
// Chromium: no image service. Run from the repository root after changing a text:
//   node infrastructure/web/og-images.mjs
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "@playwright/test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const font = readFileSync(
  path.join(
    root,
    "apps/web/node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-ext-wght-normal.woff2",
  ),
).toString("base64");
const latin = readFileSync(
  path.join(
    root,
    "apps/web/node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  ),
).toString("base64");

const CARDS = [
  {
    file: "verbysia-pl.png",
    lang: "pl",
    title: "Hiszpański dla Polaków",
    lead: "Metoda PUENTE, z wyjaśnieniami po polsku",
    from: ["#ffffff", "#dc143c"],
    to: ["#c60b1e", "#ffc400", "#c60b1e"],
  },
  {
    file: "verbysia-es.png",
    lang: "es",
    title: "Polaco para hispanohablantes",
    lead: "Método PUENTE, con explicaciones en español",
    from: ["#c60b1e", "#ffc400", "#c60b1e"],
    to: ["#ffffff", "#dc143c"],
  },
];

const flag = (x, colours) => {
  const heights = colours.length === 3 ? [20, 40, 20] : [40, 40];
  let y = 0;
  const bars = colours.map((colour, i) => {
    const bar = `<rect x="${x}" y="${y}" width="124" height="${heights[i]}" fill="${colour}"/>`;
    y += heights[i];
    return bar;
  });
  return bars.join("");
};

const html = ({ lang, title, lead, from, to }) => `<!doctype html><html lang="${lang}"><style>
@font-face{font-family:B;src:url(data:font/woff2;base64,${font});font-weight:200 800;unicode-range:U+0100-02FF}
@font-face{font-family:B;src:url(data:font/woff2;base64,${latin});font-weight:200 800;unicode-range:U+0000-00FF,U+2000-206F}
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:72px 80px;background:#2b1a55;color:#fff;font-family:B;position:relative;overflow:hidden}
.brand{font-size:40px;font-weight:700;border-bottom:6px solid #ffc53d;display:inline-block;padding-bottom:4px}
h1{font-size:88px;line-height:1.02;font-weight:800;margin:56px 0 20px;max-width:1000px;letter-spacing:-2px}
p{font-size:36px;margin:0;color:#e4dcf7}
svg{position:absolute;left:0;bottom:0}
</style><body><div class="brand">Verbysia</div><h1>${title}</h1><p>${lead}</p>
<svg width="1200" height="160" viewBox="0 0 1200 160"><g transform="translate(80 40)">${flag(0, from)}${flag(916, to)}
<path d="M140 80 Q520 -50 900 80" fill="none" stroke="#ffc53d" stroke-width="10" stroke-linecap="round"/>
<path d="M140 80H900" stroke="#ffc53d" stroke-width="10" stroke-linecap="round"/>
${[260, 390, 520, 650, 780]
  .map((x) => {
    const t = (x - 140) / 760;
    const y = 80 * (1 - t) ** 2 + 2 * t * (1 - t) * -50 + 80 * t * t;
    return `<path d="M${x} ${y}V80" stroke="#ffc53d" stroke-width="6"/>`;
  })
  .join("")}</g></svg></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const card of CARDS) {
  await page.setContent(html(card));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, "apps/web/public/og", card.file) });
}
await browser.close();
