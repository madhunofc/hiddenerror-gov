// Draws public/pattern.svg: a grid of dark tiles (squares and quarter circles) with one lit tile.
// Seeded, so the same picture comes out every time. Run: node scripts/pattern.mjs
import fs from "node:fs";

const COLS = 24, ROWS = 9, S = 60;
let seed = 20261228;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const greys = ["#0b0b0a", "#111110", "#161614", "#1d1d1a", "#24241f", "#2c2c27", "#3a3a33", "#4a4a42"];
const out = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    // denser towards the bottom, sparse at the top edge
    if (rnd() > 0.25 + (r / ROWS) * 0.75) continue;
    const x = c * S, y = r * S;
    const fill = greys[Math.floor(rnd() * greys.length)];
    const kind = rnd();
    if (kind < 0.7) out.push(`<rect x="${x + 1}" y="${y + 1}" width="${S - 2}" height="${S - 2}" fill="${fill}"/>`);
    else {
      // quarter circle anchored in one corner
      const corner = Math.floor(rnd() * 4);
      const [cx, cy] = [[x + 1, y + 1], [x + S - 1, y + 1], [x + S - 1, y + S - 1], [x + 1, y + S - 1]][corner];
      const sx = corner === 0 || corner === 3 ? 1 : -1, sy = corner < 2 ? 1 : -1;
      const R = S - 2;
      out.push(`<path d="M${cx} ${cy}h${sx * R}a${R} ${R} 0 0 ${sx * sy > 0 ? 1 : 0} ${-sx * R} ${sy * R}z" fill="${fill}"/>`);
    }
  }
}
// the one lit tile: "the record that needs a second look"
out.push(`<rect x="${15 * S + 1}" y="${6 * S + 1}" width="${S - 2}" height="${S - 2}" fill="#eef3c4"/>`);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${COLS * S} ${ROWS * S}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="">${out.join("")}</svg>\n`;
fs.writeFileSync(new URL("../public/pattern.svg", import.meta.url), svg);
console.log(`pattern.svg: ${out.length} tiles`);
