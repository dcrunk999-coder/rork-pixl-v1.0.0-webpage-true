/**
 * Round 2 previews: "Pro" fonts, with PIXL kept CENTRED in the lens at its
 * current size (42% of 400 units). "Pro" is tucked under the foot of the L,
 * right-aligned ending at (278,240) in lens units. Every corner of "Pro"
 * stays within radius ~88 of the centre, inside the 92.4-unit safe circle
 * (the opening's apothem) that the spinning blades never cross.
 * Usage: bun scripts/make-pro-options2.ts -> .rork/tmp/pro-options2/*.png
 */
import { BLADE_PATHS, C, OPENING_PATH } from "../src/lib/lens-geometry";
import { PIXL_WORDMARK_PATH, PIXL_WORDMARK_VIEWBOX } from "../src/lib/pixl-wordmark";

const OUT = new URL("../../.rork/tmp/pro-options2/", import.meta.url).pathname;
const HALF = 118;
const [wx, wy, ww, wh] = PIXL_WORDMARK_VIEWBOX.split(" ").map(Number);
const wordWidth = 168; // 42% — unchanged, centred
const scale = wordWidth / ww;
const tx = C - wordWidth / 2 - wx * scale;
const ty = C - (wh * scale) / 2 - wy * scale;

type Opt = { file: string; font: string; size: number; weight?: number; style?: string; ls?: number };
const OPTS: Opt[] = [
  { file: "opt1-orbitron.png", font: "'Orbitron',sans-serif", size: 19, weight: 700 },
  { file: "opt2-unbounded.png", font: "'Unbounded',sans-serif", size: 17, weight: 600 },
  { file: "opt3-outfit-italic.png", font: "'Outfit',sans-serif", size: 23, weight: 800, style: "italic" },
  { file: "opt4-krona.png", font: "'Krona One',sans-serif", size: 18 },
];

function svg(o: Opt) {
  const side = HALF * 2, x0 = C - HALF;
  const pro = `<text x="278" y="241" text-anchor="end" font-family="${o.font}" font-size="${o.size}"${o.weight ? ` font-weight="${o.weight}"` : ""}${o.style ? ` font-style="${o.style}"` : ""} letter-spacing="${o.ls ?? 0}" fill="url(#gold)">Pro</text>`;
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
const css = "https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Unbounded:wght@600&family=Outfit:ital,wght@1,800&family=Krona+One&display=swap";
for (const o of OPTS) {
  const html = `<html><head><link href="${css}" rel="stylesheet"></head><body style="margin:0">${svg(o)}</body></html>`;
  await page.setContent(html, { waitUntil: "networkidle", timeout: 60000 }).catch(() => page.waitForTimeout(1500));
  await page.locator("svg").screenshot({ path: OUT + o.file });
  console.log(o.file);
}
await browser.close();
