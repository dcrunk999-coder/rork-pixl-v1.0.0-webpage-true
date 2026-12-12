// Geometry of the PIXL shutter lens, shared by the hero and scripts/make-logo.ts.

export const C = 200;
export const BLADE_COUNT = 8; // even, so the two blade shades alternate evenly
export const RIM = 168; // outer edge of the blades
export const OPENING = 100; // corner radius of the opening
// Half a side's turn: puts a flat edge of the opening at the top and bottom.
const FLAT = Math.PI / BLADE_COUNT;

const pt = (r: number, a: number) => [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
const f = (n: number) => n.toFixed(2);

/** Where the line from p through q, continued past q, meets the rim circle. */
function toRim(p: readonly [number, number], q: readonly [number, number]) {
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const ox = q[0] - C;
  const oy = q[1] - C;
  const a = dx * dx + dy * dy;
  const b = 2 * (ox * dx + oy * dy);
  const c = ox * ox + oy * oy - RIM * RIM;
  const t = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  return [q[0] + t * dx, q[1] + t * dy] as const;
}

const corners = Array.from({ length: BLADE_COUNT }, (_, k) =>
  pt(OPENING, (2 * Math.PI * k) / BLADE_COUNT - Math.PI / 2 + FLAT),
);
const rimPoints = corners.map((p, k) => toRim(p, corners[(k + 1) % BLADE_COUNT]));

export const BLADE_PATHS = corners.map((_, k) => {
  const p1 = corners[(k + 1) % BLADE_COUNT];
  const p2 = corners[(k + 2) % BLADE_COUNT];
  const q0 = rimPoints[k];
  const q1 = rimPoints[(k + 1) % BLADE_COUNT];
  return `M${f(p1[0])} ${f(p1[1])}L${f(q0[0])} ${f(q0[1])}A${RIM} ${RIM} 0 0 1 ${f(q1[0])} ${f(q1[1])}L${f(p2[0])} ${f(p2[1])}Z`;
});

export const OPENING_PATH = `M${corners.map((p) => `${f(p[0])} ${f(p[1])}`).join("L")}Z`;

export const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = (2 * Math.PI * i) / 72;
  const long = i % 6 === 0;
  const [x1, y1] = pt(long ? 180 : 184, a);
  const [x2, y2] = pt(191, a);
  return { x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2), long };
});
