import { C } from "./lens-geometry";
import { PRO_HEIGHT, PRO_HULL, PRO_WIDTH } from "./pro-wordmark";

// PIXL's inked letters (outline plus its 22-unit stroke) inside PIXL_WORDMARK_VIEWBOX.
const PIXL_VB = { x: 32, y: -729, w: 2693, h: 758 };
const PIXL_INK_RIGHT = 2716;
const PIXL_INK_BOTTOM = 20;

/** Every point of "Pro" stays within this distance of the lens centre: inside
 * the circle the spinning opening always covers (its apothem is about 92.4),
 * so the blades never cross it. */
export const PRO_SAFE_RADIUS = 88;

/**
 * Where "Pro" goes for a PIXL wordmark `pixlWidth` wide, centred in the lens:
 * under the lower right of PIXL with a small gap, right-aligned with PIXL when
 * it fits, otherwise moved left (then shrunk) until it is inside the safe circle.
 */
export function proPlacement(pixlWidth: number) {
  const s = pixlWidth / PIXL_VB.w;
  const pixlTop = C - (PIXL_VB.h * s) / 2;
  const inkBottom = pixlTop + (PIXL_INK_BOTTOM - PIXL_VB.y) * s;
  const inkRight = C - pixlWidth / 2 + (PIXL_INK_RIGHT - PIXL_VB.x) * s;
  const top = inkBottom + pixlWidth * 0.03; // the blue gap

  let width = pixlWidth * 0.4;
  for (;;) {
    const scale = width / PRO_WIDTH;
    for (let right = inkRight; right > C; right -= 0.5) {
      const x = right - width;
      const fits = PRO_HULL.every(([px, py]) => Math.hypot(x + px * scale - C, top + py * scale - C) <= PRO_SAFE_RADIUS);
      if (fits) return { x, y: top, scale, width, height: PRO_HEIGHT * scale };
    }
    width *= 0.97;
  }
}
