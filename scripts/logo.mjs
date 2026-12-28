// Draws the hiddenerror fern in black and white (same geometry as the tools site's src/components/brand/fern.ts):
//   public/logo.svg     white fern, for the black page
//   public/favicon.svg  white fern on a black square, readable on light and dark browser tabs
// Run: node scripts/logo.mjs
import fs from "node:fs";

const P = [[14, 60], [14, 38], [28, 16], [54, 6]];
const r = (n) => Math.round(n * 100) / 100;
function point(t) {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]];
}
function tangentDeg(t) {
  const u = 1 - t;
  const dx = 3 * u * u * (P[1][0] - P[0][0]) + 6 * u * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0]);
  const dy = 3 * u * u * (P[1][1] - P[0][1]) + 6 * u * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1]);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}
const leafPath = (L, W) => `M0 0C${r(L * 0.3)} ${r(-W)} ${r(L * 0.75)} ${r(-W)} ${r(L)} 0C${r(L * 0.75)} ${r(W)} ${r(L * 0.3)} ${r(W)} 0 0Z`;
const STEM = `M${P[0].join(" ")}C${P[1].join(" ")} ${P[2].join(" ")} ${P[3].join(" ")}`;

const leaves = [];
const pairs = 9;
for (let i = 0; i < pairs; i++) {
  const t = 0.1 + (i * 0.86) / (pairs - 1);
  const [x, y] = point(t), along = tangentDeg(t), length = 16.5 * (1 - 0.7 * t);
  for (const side of [-1, 1]) leaves.push({ d: leafPath(length, length * 0.27), tf: `translate(${r(x)} ${r(y)}) rotate(${r(along + side * 62)})` });
}
const [tx, ty] = point(1);
leaves.push({ d: leafPath(6.5, 2.2), tf: `translate(${r(tx)} ${r(ty)}) rotate(${r(tangentDeg(1))})` });

// Each leaf gets a thin outline in the background colour, so overlapping leaves stay separate in one
// colour; the stem is drawn last, on top.
const svg = (ink, ground = "#000", square = false) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${square ? `<rect width="64" height="64" rx="12" fill="${ground}"/>` : ""}${leaves
    .map((l) => `<path d="${l.d}" transform="${l.tf}" fill="${ink}" stroke="${ground}" stroke-width="1.3" paint-order="stroke"/>`)
    .join("")}<path d="${STEM}" fill="none" stroke="${ground}" stroke-width="4.2" stroke-linecap="round"/><path d="${STEM}" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/></svg>\n`;
fs.writeFileSync(new URL("../public/logo.svg", import.meta.url), svg("#f0f1e9"));
fs.writeFileSync(new URL("../public/favicon.svg", import.meta.url), svg("#f0f1e9", "#000", true));
console.log("logo.svg, favicon.svg");
