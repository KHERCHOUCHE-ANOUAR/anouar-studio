// Writes public/cord/*.svg: the cord as still drawings, shown before WebGL starts, without WebGL,
// and to visitors who prefer reduced motion. Run again after changing curves.ts or a section's colours:
//   node --experimental-strip-types scripts/cord-stills.mts
import { writeFileSync } from "node:fs";
import { cordCurve } from "../src/lib/cord/curves.ts";
import { SCENES } from "../src/data/scenes.ts";

const N = 600;
const U = 100; // svg units per drawing unit
const f = (v: number) => (v * U).toFixed(1).replace(/\.0$/, "");

for (const scene of SCENES) {
  if (scene.cord === "away") continue;
  for (const flat of [false, true]) {
    const c = cordCurve(scene.cord, N, flat);
    const w = scene.radius * 2 * U;
    const size = 12;
    const parts: { z: number; d: string }[] = [];
    for (let i = 0; i < N - 1; i += 5) {
      let d = "";
      let z = 0;
      let inside = false;
      for (let k = i; k <= Math.min(N - 1, i + 5); k++) {
        d += `${k === i ? "M" : "L"}${f(c[k * 3])} ${f(-c[k * 3 + 1])}`;
        z += c[k * 3 + 2];
        inside ||= Math.abs(c[k * 3]) < size + 1 && Math.abs(c[k * 3 + 1]) < size + 1;
      }
      if (inside) parts.push({ z, d });
    }
    parts.sort((a, b) => a.z - b.z);
    const layer = (_: unknown, i: number) => ["e", "a", "b"].map((c) => `<use href="#p${i}" class="${c}"/>`).join("");
    const css =
      `.e{stroke:${scene.edge};stroke-width:${w.toFixed(1)}}.a{stroke:${scene.a};stroke-width:${(w * 0.84).toFixed(1)};stroke-linecap:round}` +
      `.b{stroke:${scene.b};stroke-width:${(w * 0.34).toFixed(1)};stroke-dasharray:${(w * 0.5).toFixed(1)} ${(w * 1.3).toFixed(1)}}.s{stroke:#000;stroke-width:${w.toFixed(1)}}`;
    writeFileSync(
      `public/cord/${scene.id}-${flat ? "flat" : "tall"}.svg`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-size * U} ${-size * U} ${2 * size * U} ${2 * size * U}" fill="none" stroke-linejoin="round">` +
        `<style>${css}</style><defs>${parts.map((p, i) => `<path id="p${i}" d="${p.d}"/>`).join("")}</defs>` +
        `<g transform="translate(24 32)" opacity=".2" class="s">${parts.map((_, i) => `<use href="#p${i}"/>`).join("")}</g>${parts.map(layer).join("")}</svg>\n`,
    );
  }
}
