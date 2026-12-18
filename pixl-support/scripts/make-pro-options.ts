/**
 * Preview options for a small "Pro" at the lower right of PIXL in the hero lens.
 * PIXL is shrunk/shifted slightly so "Pro" stays inside the safe circle
 * (radius = opening apothem, 92.4 units) that the spinning blades never cross.
 * Usage: bun scripts/make-pro-options.ts  ->  .rork/tmp/pro-options/*.png
 */
import { BLADE_PATHS, C, OPENING_PATH } from "../src/lib/lens-geometry";
import { PIXL_WORDMARK_PATH, PIXL_WORDMARK_VIEWBOX } from "../src/lib/pixl-wordmark";

const OUT = new URL("../../.rork/tmp/pro-options/", import.meta.url).pathname;
const HALF = 118;
const [wx, wy, ww, wh] = PIXL_WORDMARK_VIEWBOX.split(" ").map(Number);
const wordWidth = 144; // 36% of the 400-unit lens (hero was 42%)
const scale = wordWidth / ww;
const cx = 188, cy = 194; // PIXL centre, nudged left/up to make room
const tx = cx - wordWidth / 2 - wx * scale;
const ty = cy - (wh * scale) / 2 - wy * scale;

type Opt = { file: string; font: string; size: number; weight?: number; style?: string; skew?: string; face?: string };
const OPTS: Opt[] = [
  { file: "opt1-sora-bold.png", font: "'Sora',sans-serif", size: 27, weight: 700 },
  { file: "opt2-sora-bold-italic.png", font: "'Sora',sans-serif", size: 27, weight: 700, skew: "skewX(-10)" },
  { file: "opt3-inter-bold-italic.png", font: "'Inter',sans-serif", size: 27, weight: 700, style: "italic" },
  { file: "opt4-dripping-marker.png", font: "'A Dripping Marker',sans-serif", size: 30, face: "marker" },
];

function svg(o: Opt) {
  const side = HALF * 2, x0 = C - HALF;
  const pro = `<text x="226" y="238" font-family="${o.font}" font-size="${o.size}"${o.weight ? ` font-weight="${o.weight}"` : ""}${o.style ? ` font-style="${o.style}"` : ""} fill="url(#gold)"${o.skew ? ` transform="translate(226 238) ${o.skew} translate(-226 -238)"` : ""}>Pro</text>`;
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
const markerB64 = await Bun.file(new URL("../public/fonts/ADrippingMarker.ttf", import.meta.url)).arrayBuffer().then(b => Buffer.from(b).toString("base64"));
for (const o of OPTS) {
  const face = o.face === "marker"
    ? `@font-face{font-family:'A Dripping Marker';src:url(data:font/ttf;base64,${markerB64}) format('truetype');}`
    : "";
  const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Sora:wght@700&family=Inter:ital,wght@0,700;1,700&display=swap" rel="stylesheet"><style>${face}body{margin:0}</style></head><body>${svg(o)}</body></html>`;
  await page.setContent(html, { waitUntil: "networkidle", timeout: 60000 }).catch(() => page.waitForTimeout(1500));
  await page.locator("svg").screenshot({ path: OUT + o.file });
  console.log(o.file);
}
await browser.close();
