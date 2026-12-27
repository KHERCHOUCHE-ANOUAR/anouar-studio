/**
 * The drawings the cord can take. Each one is a single stroke through hand-placed points,
 * x right, y up, z towards the viewer, roughly inside its `box`.
 * Pure maths, no DOM: used by the WebGL cord and by scripts/cord-stills.mts.
 */
export type Point = readonly [number, number, number?];
export type CordName = "tangle" | "loose" | "clock" | "paper" | "book" | "parcel" | "horn" | "line" | "undone" | "handset" | "away" | Lasso;
/** A loop thrown around something: five hands, five loops. */
export type Lasso = `lasso${0 | 1 | 2 | 3 | 4}`;

interface Drawing {
  /** Width and height the drawing needs, in its own units. */
  box: readonly [number, number];
  core: Point[];
  /** A different core and size for the phone version, where needed. */
  flatCore?: Point[];
  flatBox?: readonly [number, number];
  /** Tails that leave through the top and bottom (text sits beside the drawing). */
  tall: readonly [Point[], Point[]];
  /** Tails that leave through the sides (text sits below the drawing). */
  flat: readonly [Point[], Point[]];
}

type P3 = [number, number, number];
const p3 = (p: Point): P3 => [p[0], p[1], p[2] ?? 0];

/** Catmull-Rom through the points, resampled to n points at equal distances. Returns xyz triples. */
export function resample(points: Point[], n: number, detail = 24): Float32Array {
  const P = points.map(p3);
  const at = (i: number) => P[Math.max(0, Math.min(P.length - 1, i))];
  const d: P3[] = [];
  for (let i = 0; i < P.length - 1; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < detail; k++) {
      const t = k / detail;
      d.push(
        [0, 1, 2].map(
          (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t * t * t),
        ) as P3,
      );
    }
  }
  d.push(at(P.length));
  const len = [0];
  for (let i = 1; i < d.length; i++) len.push(len[i - 1] + Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1], d[i][2] - d[i - 1][2]));
  const out = new Float32Array(n * 3);
  for (let i = 0, j = 0; i < n; i++) {
    const s = (len[len.length - 1] * i) / (n - 1);
    while (j < len.length - 2 && len[j + 1] < s) j++;
    const f = Math.min(1, (s - len[j]) / (len[j + 1] - len[j] || 1));
    for (let k = 0; k < 3; k++) out[i * 3 + k] = d[j][k] + (d[j + 1][k] - d[j][k]) * f;
  }
  return out;
}

/** Rounds every bend, so the cord never folds tighter than real rope would. */
function relax(points: Point[], n: number, rounds: number): Point[] {
  let a = resample(points, n);
  for (let r = 0; r < rounds; r++) {
    const b = a.slice();
    for (let i = 3; i < n * 3 - 3; i++) b[i] = a[i] * 0.5 + (a[i - 3] + a[i + 3]) * 0.25;
    a = b;
  }
  return Array.from({ length: n }, (_, i) => [a[i * 3], a[i * 3 + 1], a[i * 3 + 2]] as const);
}

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ball(seed: number, count: number, rx: number, ry: number, rz: number, cx = 0): Point[] {
  const r = random(seed);
  return Array.from({ length: count }, (_, i) => {
    const a = i * 2.399 + r() * 1.3;
    const b = Math.acos(2 * r() - 1);
    const q = 0.72 + 0.28 * r();
    return [cx + q * Math.sin(b) * Math.cos(a) * rx, q * Math.sin(b) * Math.sin(a) * ry, q * Math.cos(b) * rz] as const;
  });
}

function arc(r: number, from: number, to: number, count: number, z0: number, z1: number): Point[] {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const a = ((from + (to - from) * t) * Math.PI) / 180;
    return [r * Math.cos(a), r * Math.sin(a), z0 + (z1 - z0) * t] as const;
  });
}

/** Loops along a line, like handwriting practice: `drift` forward per turn, radius `r`. */
function loops(turns: number, r: number, drift: number): Point[] {
  const count = Math.round(turns * 12);
  return Array.from({ length: count + 1 }, (_, i) => {
    const a = (i / 12) * 2 * Math.PI;
    return [(i / 12) * drift + r * Math.sin(a) - (turns * drift) / 2, -r * Math.cos(a) + r, 0.16 * Math.sin(a / 2 + 0.6)] as const;
  });
}
const turn = (points: Point[]): Point[] => points.map(([x, y, z]) => [y, -x, z] as const);

const tangle = relax([[-1.75, -0.25, 0.1], [-1.2, -0.1, 0.2], ...ball(23, 34, 1.75, 1.5, 0.85), [1.2, 0.15, 0.1], [1.75, 0.15, 0.1]], 620, 34);

const undone: Point[] = [
  [-4.2, 0.05, 0],
  ...relax([[-3.8, 0, 0], ...ball(5, 15, 1.05, 1.15, 0.5, -3), [-2.2, 0, 0]], 170, 14),
  [-1.75, -0.12, 0], [-1.3, -0.3, 0.02], [-0.82, -0.12, 0.05], [-0.68, 0.3, 0.08], [-0.98, 0.52, 0.1], [-1.3, 0.3, 0.1], [-1.2, -0.16, 0.12],
  [-0.85, -0.42, 0.14], [-0.56, -0.2, 0.16], [-0.62, 0.12, 0.2], [-0.9, 0.16, 0.22], [-0.86, -0.12, 0.24], [-0.4, -0.14, 0.1], [0.1, -0.06, 0],
  [0.8, -0.14, 0], [1.22, 0.12, 0.02], [1.18, 0.52, 0.06], [0.9, 0.6, 0.1], [0.68, 0.38, 0.12], [0.86, 0, 0.14], [1.4, -0.14, 0.08], [2, -0.02, 0],
  [3, 0, 0], [4.2, 0, 0],
];

const coil: Point[] = Array.from({ length: 73 }, (_, i) => {
  const t = i / 72;
  const a = t * 9 * 2 * Math.PI;
  return [1.02 - t * 1.2 - 0.19 * Math.sin(a), -0.21 - 0.72 * Math.sin(t * 1.7) + 0.19 * Math.cos(a), 0.17 * Math.sin(a)] as const;
});

/** A point on the loop, at an angle in turns from the top, clockwise. `grow` 1 is the cord, less is inside it. */
function lassoPoint(seed: number, turns: number, grow = 1): [number, number] {
  const a = Math.PI / 2 - turns * 2 * Math.PI;
  const soft = (v: number) => Math.sign(v) * Math.abs(v) ** 0.62;
  const wobble = 1 + 0.035 * Math.sin(2 * a + seed * 1.7) + 0.03 * Math.sin(3 * a + seed * 2.3);
  return [1.42 * soft(Math.cos(a)) * wobble * grow, 1.07 * soft(Math.sin(a)) * wobble * grow];
}

/** The inside of a loop as an SVG path in a 0..1 box, to cut a picture to it. The box is LASSO_BOX. */
export const LASSO_BOX = [3, 2.25] as const;
export function lassoClip(seed: number): string {
  const points = Array.from({ length: 90 }, (_, i) => {
    const [x, y] = lassoPoint(seed, i / 90);
    return `${(x / LASSO_BOX[0] + 0.5).toFixed(4)} ${(0.5 - y / LASSO_BOX[1]).toFixed(4)}`;
  });
  return `M${points.join("L")}Z`;
}

function lasso(seed: number): Drawing {
  const from = -0.06;
  const ring = Array.from({ length: 45 }, (_, i) => {
    const t = i / 44;
    const [x, y] = lassoPoint(seed, from + t * 1.13);
    return [x, y, 0.02 + 0.2 * Math.max(0, t - 0.75) * 4 * 0.6] as const;
  });
  const [sx, sy] = lassoPoint(seed, from);
  const [ex, ey] = lassoPoint(seed, from + 1.13);
  return {
    box: [3.15, 2.5],
    core: ring,
    tall: [[[sx - 0.9, 7, 0], [sx - 1.1, 3.4, 0], [sx - 0.75, sy + 0.55, 0], [sx - 0.3, sy + 0.12, 0]], [[ex + 0.3, ey + 0.02, 0.1], [ex + 0.7, ey + 0.5, 0.05], [ex + 0.6, 3, 0], [ex + 0.2, 7, 0]]],
    flat: [[[-7, 1.3, 0], [-2.4, 1.5, 0], [sx - 0.4, sy + 0.1, 0]], [[ex + 0.4, ey, 0.1], [2.2, 1.2, 0], [7, 1.5, 0]]],
  };
}

const DRAWINGS: Record<CordName, Drawing> = {
  lasso0: lasso(0), lasso1: lasso(1), lasso2: lasso(2), lasso3: lasso(3), lasso4: lasso(4),
  tangle: {
    box: [3.2, 2.6],
    core: tangle,
    tall: [[[-7, 0.9, 0], [-4.6, 0.55, 0], [-2.9, -0.2, 0]], [[2.35, 0.08, 0.04], [3.2, -0.12, 0], [4.8, 0.35, 0], [7, 0.4, 0]]],
    flat: [[[-7, 0.6, 0], [-4, 0.45, 0], [-2.7, -0.2, 0]], [[2.35, 0.08, 0.04], [3.2, -0.05, 0], [4.8, 0.3, 0], [7, 0.4, 0]]],
  },
  loose: {
    box: [2.6, 2.6],
    core: turn(loops(4, 0.62, 0.86)),
    tall: [[[7, 1.9, 0], [3, 2.1, 0], [1, 2.35, 0], [-0.1, 2.3, 0]], [[-0.2, -2.4, 0], [0.4, -4, 0], [0, -7, 0]]],
    flatCore: loops(3, 0.72, 1),
    flatBox: [3.5, 2],
    flat: [[[-7, 0.5, 0], [-4, 0.3, 0], [-2.6, 0, 0]], [[2.6, 0, 0], [4, 0.2, 0], [7, 0.1, 0]]],
  },
  clock: {
    box: [2.5, 2.5],
    core: [
      ...arc(1, 100, -262, 32, 0, 0.12),
      [-0.42, 0.86, 0.16], [-0.62, 0.5, 0.2], [-0.42, 0.16, 0.22], [-0.12, 0.02, 0.22], [0, 0.16, 0.22], [0.02, 0.44, 0.24], [0.04, 0.66, 0.26], [0.1, 0.7, 0.3], [0.15, 0.62, 0.33],
      [0.13, 0.3, 0.33], [0.14, 0.04, 0.33], [0.3, -0.1, 0.33], [0.5, -0.2, 0.32], [0.58, -0.28, 0.3], [0.52, -0.37, 0.26], [0.3, -0.38, 0.2], [0.1, -0.52, 0.1], [0.06, -0.85, -0.1],
    ],
    tall: [[[0.6, 7, 0], [0.55, 3, 0], [0.42, 1.7, 0], [0.16, 1.14, 0]], [[0.12, -1.4, -0.1], [0.4, -2.2, 0], [0.1, -4, 0], [0, -7, 0]]],
    flat: [[[-7, 1.7, 0], [-2.4, 1.6, 0], [-0.8, 1.3, 0]], [[0.22, -1.14, -0.1], [0.75, -1.3, 0], [1.6, -1.12, 0], [3, -1, 0], [7, -1.2, 0]]],
  },
  paper: {
    box: [2.3, 2.5],
    core: [
      [-0.78, 0.98, 0], [-0.77, 0.6, 0], [-0.78, 0, 0], [-0.77, -0.9, 0], [-0.72, -1.05, 0], [-0.55, -1.09, 0], [0.3, -1.08, 0], [0.62, -1.08, 0], [0.75, -0.96, 0], [0.77, -0.3, 0], [0.77, 0.4, 0],
      [0.72, 0.57, 0], [0.55, 0.74, 0], [0.32, 0.98, 0], [0.2, 1.02, 0.02], [0.13, 0.9, 0.05], [0.15, 0.64, 0.08], [0.28, 0.53, 0.1], [0.55, 0.53, 0.12], [0.66, 0.43, 0.14], [0.52, 0.31, 0.14],
      [0.1, 0.3, 0.14], [-0.42, 0.3, 0.14], [-0.53, 0.19, 0.14], [-0.42, 0.08, 0.14], [0.26, 0.08, 0.14], [0.38, -0.03, 0.14], [0.26, -0.14, 0.14], [-0.36, -0.14, 0.14], [-0.5, -0.25, 0.14],
      [-0.42, -0.38, 0.15], [-0.22, -0.52, 0.16], [-0.09, -0.72, 0.18], [0, -0.79, 0.19], [0.1, -0.7, 0.2], [0.42, -0.2, 0.24], [0.8, 0.26, 0.26], [1.1, 0.52, 0.2],
    ],
    tall: [[[-0.4, 7, 0], [-0.5, 3, 0], [-0.7, 1.7, 0]], [[1.4, 0.5, 0.1], [1.42, -0.1, 0], [1.15, -1.2, 0], [0.9, -3, 0], [0.8, -7, 0]]],
    flat: [[[-7, 1.5, 0], [-2.2, 1.45, 0], [-1.05, 1.3, 0]], [[1.7, 0.8, 0.1], [3, 0.7, 0], [7, 0.8, 0]]],
  },
  book: {
    box: [2.7, 2.1],
    core: [
      [-1.12, -0.6, 0], [-0.7, -0.56, 0], [-0.3, -0.62, 0], [-0.05, -0.76, 0], [0.01, -0.62, 0.03], [0.01, -0.2, 0.05], [0, 0.3, 0.05], [-0.04, 0.55, 0.05], [-0.28, 0.71, 0], [-0.7, 0.77, 0], [-1.02, 0.7, 0],
      [-1.13, 0.55, 0], [-1.13, 0, 0], [-1.12, -0.62, 0], [-1.02, -0.86, -0.08], [-0.6, -0.84, -0.1], [-0.25, -0.9, -0.1], [0, -1.02, -0.1], [0.25, -0.9, -0.1], [0.6, -0.84, -0.1], [1.02, -0.86, -0.05],
      [1.13, -0.62, 0], [1.13, 0, 0], [1.13, 0.55, 0], [1.02, 0.7, 0], [0.7, 0.77, 0], [0.32, 0.7, 0.04], [0.14, 0.54, 0.1], [0.24, 0.4, 0.14], [0.5, 0.41, 0.14], [0.8, 0.42, 0.14], [0.9, 0.31, 0.14],
      [0.78, 0.2, 0.14], [0.35, 0.16, 0.14], [0.24, 0.05, 0.14], [0.36, -0.05, 0.14], [0.78, -0.03, 0.14], [0.9, -0.14, 0.14], [0.76, -0.25, 0.14], [0.36, -0.29, 0.14], [0.28, -0.4, 0.15], [0.45, -0.48, 0.17], [0.85, -0.42, 0.2],
      [1.25, -0.3, 0.2],
    ],
    tall: [[[-0.4, 7, 0], [-0.8, 3.4, 0], [-1.35, 1.6, 0], [-1.62, 0.4, 0], [-1.5, -0.4, 0]], [[1.6, -0.4, 0.1], [1.7, -0.9, 0], [1.3, -1.8, 0], [0.9, -3.4, 0], [0.6, -7, 0]]],
    flat: [[[-7, -0.5, 0], [-2.6, -0.65, 0], [-1.6, -0.66, 0]], [[2.2, 0.05, 0.1], [3.4, 0.2, 0], [7, 0.1, 0]]],
  },
  parcel: {
    box: [2.5, 2.4],
    core: [
      [-0.92, 0.46, 0], [-0.5, 0.24, 0.02], [0, 0, 0.04], [0.45, 0.22, 0.04], [0.88, 0.45, 0.02], [0.95, 0.4, 0], [0.94, 0, 0], [0.93, -0.46, 0], [0.86, -0.57, 0], [0.45, -0.79, 0], [0.04, -1.0, 0.05], [-0.01, -0.94, 0.06],
      [0, -0.5, 0.06], [-0.01, -0.1, 0.1], [-0.08, 0.0, 0.1], [-0.45, 0.19, 0.12], [-0.86, 0.41, 0.1], [-0.94, 0.34, 0.05], [-0.94, 0, 0], [-0.93, -0.48, 0], [-0.86, -0.57, 0], [-0.45, -0.79, 0], [-0.05, -1.01, -0.05],
      [0.3, -0.88, -0.1], [0.88, -0.56, -0.12], [0.97, -0.4, -0.12], [0.97, 0.36, -0.1], [0.88, 0.5, -0.05], [0.45, 0.74, 0], [0.04, 0.95, 0.02], [-0.06, 0.95, 0.02], [-0.45, 0.74, 0.05], [-0.8, 0.56, 0.08],
      [-0.78, 0.47, 0.14], [-0.4, 0.62, 0.2], [0, 0.44, 0.2], [0.4, 0.28, 0.2], [0.52, 0.12, 0.2], [0.5, -0.16, 0.2], [0.36, -0.32, 0.22], [0.32, -0.46, 0.24], [0.44, -0.56, 0.25], [0.6, -0.4, 0.26], [0.9, 0.0, 0.26], [1.25, 0.3, 0.2],
    ],
    tall: [[[-0.2, 7, 0], [-0.6, 3.4, 0], [-1.2, 1.7, 0], [-1.25, 0.8, 0]], [[1.55, 0.3, 0.1], [1.58, -0.2, 0], [1.25, -1.4, 0], [0.8, -3.2, 0], [0.6, -7, 0]]],
    flat: [[[-7, 0.8, 0], [-2.6, 0.95, 0], [-1.4, 0.72, 0]], [[1.9, 0.5, 0.1], [3, 0.3, 0], [7, 0.4, 0]]],
  },
  horn: {
    box: [2.9, 2.3],
    core: [
      [-1.2, -0.02, 0], [-1.14, 0.22, 0], [-0.95, 0.31, 0], [-0.55, 0.33, 0], [-0.1, 0.52, 0], [0.5, 0.88, 0], [0.7, 0.96, 0], [0.84, 0.88, 0.03], [0.88, 0.6, 0.04], [0.9, 0.1, 0.06], [0.87, -0.5, 0.06], [0.8, -0.76, 0.04], [0.65, -0.8, 0.02],
      [0.45, -0.7, 0], [-0.1, -0.36, 0], [-0.55, -0.2, 0], [-0.95, -0.19, 0], [-1.1, -0.1, 0.04], [-1.02, 0.03, 0.1], [-0.7, 0.06, 0.13], [-0.55, 0.14, 0.14], [-0.52, 0.02, 0.14], [-0.54, -0.2, 0.14], [-0.51, -0.5, 0.1],
      [-0.44, -0.92, 0.06], [-0.3, -1.05, 0.06], [-0.14, -0.96, 0.08], [-0.15, -0.6, 0.1], [-0.08, -0.32, 0.12], [0.2, -0.1, 0.14], [0.65, 0.05, 0.15], [1.02, 0.12, 0.14], [1.2, 0.3, 0.1], [1.16, 0.52, 0.06], [1.2, 0.66, 0.05],
      [1.34, 0.62, 0.05], [1.4, 0.3, 0.05], [1.38, -0.2, 0.05], [1.46, -0.38, 0.05],
    ],
    tall: [[[-0.6, 7, 0], [-0.9, 3.4, 0], [-1.5, 1.6, 0], [-1.62, 0.2, 0], [-1.45, -0.28, 0]], [[1.6, -0.6, 0], [1.5, -1.3, 0], [1.1, -3, 0], [0.8, -7, 0]]],
    flat: [[[-7, -1.1, 0], [-2.6, -1.2, 0], [-1.6, -0.75, 0]], [[1.65, -0.3, 0], [1.9, 0.4, 0], [3, 0.8, 0], [7, 0.6, 0]]],
  },
  line: {
    box: [1.2, 2.6],
    core: [[0.1, 1.2, 0], [-0.22, 0.5, 0], [0.18, -0.4, 0], [-0.08, -1.2, 0]],
    tall: [[[0.4, 7, 0], [-0.3, 4, 0], [0.24, 2.2, 0]], [[0.16, -2, 0], [-0.2, -3.4, 0], [0.2, -7, 0]]],
    flat: [[[0.1, 16, 0], [0.3, 9, 0], [-0.1, 6, 0], [-0.3, 4, 0], [0.24, 2.2, 0]], [[0.16, -2, 0], [-0.2, -3.4, 0], [0.2, -6, 0], [-0.1, -9, 0], [0, -16, 0]]],
  },
  undone: {
    box: [8, 1.7],
    core: undone,
    tall: [[[-12, 0.6, 0], [-7, 0.4, 0], [-5, 0.15, 0]], [[6, 0, 0], [9, 0, 0], [12, 0, 0]]],
    // Knots at y = 3, 1, -1, -3: one beside each step.
    flatCore: turn(undone).map(([x, y, z]) => [x * 0.68, y, z] as const),
    flatBox: [1.25, 8],
    flat: [[[-7, 4.5, 0], [-2.5, 4.45, 0], [-0.5, 4.4, 0]], [[-0.05, -4.6, 0], [-0.8, -5, 0], [-2.5, -5.1, 0], [-7, -5.1, 0]]],
  },
  handset: {
    box: [3.1, 3],
    core: [
      [1.32, 0.23, 0], [1.05, 0.21, 0], [0.76, 0.22, 0], [0.6, 0.31, 0], [0.55, 0.53, 0], [0.42, 0.71, 0], [0, 0.8, 0], [-0.42, 0.71, 0], [-0.55, 0.53, 0], [-0.6, 0.31, 0], [-0.76, 0.22, 0], [-1.05, 0.21, 0], [-1.32, 0.25, 0],
      [-1.45, 0.41, 0], [-1.44, 0.75, 0], [-1.22, 1.11, 0], [-0.75, 1.32, 0], [0, 1.4, 0], [0.75, 1.32, 0], [1.22, 1.11, 0], [1.44, 0.75, 0.02], [1.46, 0.41, 0.08], [1.34, 0.17, 0.12], [1.16, 0.07, 0.1],
      ...coil,
    ],
    tall: [[[1.7, 7.45, 0], [1.9, 3.65, 0], [2.05, 1.45, 0], [1.95, 0.55, -0.05], [1.65, 0.27, -0.05]], [[-0.3, -0.97, 0], [-0.1, -1.27, 0], [0.7, -1.5, 0], [2.2, -1.35, 0], [7, -1.95, 0]]],
    flat: [[[7, 1.85, 0], [2.8, 1.55, 0], [2, 0.65, -0.05], [1.62, 0.29, -0.05]], [[-0.3, -0.97, 0], [-0.1, -1.27, 0], [0.7, -1.45, 0], [2.2, -1.25, 0], [7, -1.45, 0]]],
  },
  away: {
    box: [2, 2],
    core: [[8, 1, 0], [8.4, 0, 0], [8, -1, 0]],
    tall: [[[9, 7, 0], [8, 3, 0]], [[8, -3, 0], [9, -7, 0]]],
    flat: [[[9, 7, 0], [8, 3, 0]], [[8, -3, 0], [9, -7, 0]]],
  },
};

export const CORD_NAMES = Object.keys(DRAWINGS) as CordName[];

/** `flat` is the phone version: text below the drawing. */
export function cordCurve(name: CordName, n: number, flat: boolean): Float32Array {
  const d = DRAWINGS[name];
  const [a, b] = flat ? d.flat : d.tall;
  const core = (flat && d.flatCore) || d.core;
  return resample([...a, ...core, ...b], n, core.length > 200 ? 6 : 24);
}

export function cordBox(name: CordName, flat: boolean): readonly [number, number] {
  const d = DRAWINGS[name];
  return (flat && d.flatBox) || d.box;
}
