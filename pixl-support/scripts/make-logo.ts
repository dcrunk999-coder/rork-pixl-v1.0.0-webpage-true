/**
 * Makes the PIXL website logo: the hero lens's iris (flat-edged 8-sided
 * opening, 8 blades) close up, with the gold PIXL wordmark in the middle.
 *
 * Writes public/pixl-logo.svg, public/pixl-logo-512.png (square, also the
 * Apple touch icon) and rounded browser-tab icons pixl-logo-rounded-64.png and
 * pixl-logo-rounded-192.png.
 *
 * Usage: bun scripts/make-logo.ts
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";

import { BLADE_PATHS, C, OPENING_PATH } from "../src/lib/lens-geometry";
import { PIXL_WORDMARK_PATH, PIXL_WORDMARK_VIEWBOX } from "../src/lib/pixl-wordmark";
import { proPlacement } from "../src/lib/pro-placement";
import { PRO_BASELINE, PRO_GLYPHS } from "../src/lib/pro-wordmark";

const PUBLIC = join(import.meta.dir, "..", "public");
const HALF = 118; // half the crop: corners stay inside the blades (rim 168)
const RADIUS = 0.2237; // iOS app icon corner radius as a share of the side

function logoSvg(rounded: boolean) {
  const side = HALF * 2;
  const x0 = C - HALF;
  const [wx, wy, ww, wh] = PIXL_WORDMARK_VIEWBOX.split(" ").map(Number);
  const wordWidth = side * 0.66;
  const scale = wordWidth / ww;
  const tx = C - wordWidth / 2 - wx * scale;
  const ty = C - (wh * scale) / 2 - wy * scale;
  const pro = proPlacement(wordWidth);
  const clip = rounded
    ? `<clipPath id="corner"><rect x="${x0}" y="${x0}" width="${side}" height="${side}" rx="${side * RADIUS}"/></clipPath>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${x0} ${side} ${side}" width="512" height="512">
<defs>
<radialGradient id="glass" cx="0.42" cy="0.38" r="0.7"><stop offset="0" stop-color="#24456B"/><stop offset="0.6" stop-color="#14243D"/><stop offset="1" stop-color="#0B1424"/></radialGradient>
${PRO_GLYPHS.map((g, i) => `<linearGradient id="pro-gold-${i}" x1="0" y1="${pro.y + g.top * pro.scale}" x2="0" y2="${pro.y + PRO_BASELINE * pro.scale}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FBDB93"/><stop offset="0.55" stop-color="#EAAC3F"/><stop offset="1" stop-color="#C38525"/></linearGradient>`).join("\n")}
<linearGradient id="gold" x1="0" y1="${wy}" x2="0" y2="${wy + wh}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FBDB93"/><stop offset="0.55" stop-color="#EAAC3F"/><stop offset="1" stop-color="#C38525"/></linearGradient>
${clip}
</defs>
<g${rounded ? ' clip-path="url(#corner)"' : ""}>
<rect x="${x0}" y="${x0}" width="${side}" height="${side}" fill="#101B30"/>
${BLADE_PATHS.map((d, i) => `<path d="${d}" fill="${i % 2 === 0 ? "#1C2C47" : "#22375A"}" stroke="#D4A958" stroke-opacity="0.7" stroke-width="1.5" stroke-linejoin="round"/>`).join("\n")}
<path d="${OPENING_PATH}" fill="url(#glass)"/>
<path transform="translate(${tx} ${ty}) scale(${scale})" d="${PIXL_WORDMARK_PATH}" fill="url(#gold)" stroke="url(#gold)" stroke-width="22" stroke-linejoin="round"/>
${PRO_GLYPHS.map((g, i) => `<path transform="translate(${pro.x} ${pro.y}) scale(${pro.scale})" d="${g.d}" fill="url(#pro-gold-${i})" stroke="url(#pro-gold-${i})" stroke-width="36" stroke-linejoin="round"/>`).join("\n")}
</g>
</svg>`;
}

writeFileSync(join(PUBLIC, "pixl-logo.svg"), logoSvg(false));

const { chromium } = await import("/usr/local/lib/node_modules/playwright/index.mjs");
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function render(svg: string, size: number, name: string) {
  await page.setViewportSize({ width: size, height: size });
  const html = `<html><head></head><body style="margin:0;background:transparent">${svg.replace('width="512" height="512"', `width="${size}" height="${size}"`)}</body></html>`;
  await page.setContent(html);
  await page.locator("svg").screenshot({ path: join(PUBLIC, name), omitBackground: true });
  console.log(name, size);
}

await render(logoSvg(false), 512, "pixl-logo-512.png");
await render(logoSvg(true), 192, "pixl-logo-rounded-192.png");
await render(logoSvg(true), 64, "pixl-logo-rounded-64.png");
await browser.close();
