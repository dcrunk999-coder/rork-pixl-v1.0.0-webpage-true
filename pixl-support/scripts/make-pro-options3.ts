/**
 * Round 3 previews: stylish "Pro" fonts (fashion/editorial), PIXL centred at
 * its current size. "Pro" ends at (278,241) lens units — inside the 92.4-unit
 * safe circle the spinning blades never cross.
 * Usage: bun scripts/make-pro-options3.ts -> .rork/tmp/pro-options3/*.png
 */
import { BLADE_PATHS, C, OPENING_PATH } from "../src/lib/lens-geometry";
import { PIXL_WORDMARK_PATH, PIXL_WORDMARK_VIEWBOX } from "../src/lib/pixl-wordmark";

const OUT = new URL("../../.rork/tmp/pro-options3/", import.meta.url).pathname;
const HALF = 118;
const [wx, wy, ww, wh] = PIXL_WORDMARK_VIEWBOX.split(" ").map(Number);
const wordWidth = 168;
const scale = wordWidth / ww;
const tx = C - wordWidth / 2 - wx * scale;
const ty = C - (wh * scale) / 2 - wy * scale;

type Opt = { file: string; font: string; size: number; weight?: number; style?: string; y?: number };
const OPTS: Opt[] = [
  { file: "opt1-playfair-italic.png", font: "'Playfair Display',serif", size: 25, weight: 700, style: "italic" },
  { file: "opt2-cormorant-italic.png", font: "'Cormorant Garamond',serif", size: 28, weight: 600, style: "italic" },
  { file: "opt3-great-vibes.png", font: "'Great Vibes',cursive", size: 27, y: 244 },
  { file: "opt4-jost-italic.png", font: "'Jost',sans-serif", size: 23, weight: 800, style: "italic" },
];

function svg(o: Opt) {
  const side = HALF * 2, x0 = C - HALF;
  const pro = `<text x="278" y="${o.y ?? 241}" text-anchor="end" font-family="${o.font}" font-size="${o.size}"${o.weight ? ` font-weight="${o.weight}"` : ""}${o.style ? ` font-style="${o.style}"` : ""} fill="url(#gold)">Pro</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${x0} ${side} ${side}" width="512" height="512">
<defs>
<radialGradient id="glass" cx="0.42" cy="0.38" r="0.7"><stop offset="0" stop-color="#24456B"/><stop offset="0.6" stop-color="#14243D"/><stop offset="1" stop-color="#0B1424"/></radialGradient>
<linearGradient id="gold" x1="0" y1="${wy}" x2="0" y2="${wy + wh}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FBDB93"/><stop offset="0.55" stop-color="#EAAC3F"/><stop offset="1" stop-color="#C38525"/></linearGradient>
</defs>
<rect x="${x0}" y="${x0}" width="${side}" height="${side}" fill="#101B30"/>
${BLADE_PATHS.map((d, i) => `<path d="${d}" fill="${i % 2 === 0 ? "#1C2C47" : "#22375A"}" stroke="#D4A958" stroke-opacity="0.7" stroke-width="1.5" stroke-linejoin="round"/>`).join("\n")}
<path d="${OPENING_PATH}" fill="url(#glass)"/>
<path transform="translate(${tx} ${ty}) scale(${scale})" d="${PIXL_WORDMARK_PATH}" fill="url(#gold)" stroke="url(#gold)" stroke-width="22" stroke-linejoin="round"/>
${pro}
</svg>`;
}

const { chromium } = await import("/usr/local/lib/node_modules/playwright/index.mjs");
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 512, height: 512 });
const css = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700&family=Cormorant+Garamond:ital,wght@1,600&family=Great+Vibes&family=Jost:ital,wght@1,800&display=swap";
for (const o of OPTS) {
  const html = `<html><head><link href="${css}" rel="stylesheet"></head><body style="margin:0">${svg(o)}</body></html>`;
  await page.setContent(html, { waitUntil: "networkidle", timeout: 60000 }).catch(() => page.waitForTimeout(1500));
  await page.locator("svg").screenshot({ path: OUT + o.file });
  console.log(o.file);
}
await browser.close();
