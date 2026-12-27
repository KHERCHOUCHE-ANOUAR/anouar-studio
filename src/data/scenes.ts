import type { CordName } from "@/lib/cord/curves";

/** Scenes in page order: the drawing the cord takes, and its colours. */
export interface Scene {
  id: string;
  cord: CordName;
  /** Page colour and text colour. Every pair passes 4.5:1. */
  ground: string;
  text: string;
  /** Cord colour, tracer thread, and the edge used by the still drawings. */
  a: string;
  b: string;
  edge: string;
  /** Cord thickness, in the drawing's own units. */
  radius: number;
}

const WHITE = "#f7f4ee";
const INK = "#101114";

export const SCENES = [
  { id: "top", cord: "tangle", ground: "#1f35d6", text: "#ffffff", a: WHITE, b: "#ff5a1f", edge: "#8d94c4", radius: 0.078 },
  { id: "services", cord: "loose", ground: "#eceef1", text: INK, a: "#ff4a1c", b: "#ffe1d2", edge: "#a82c0c", radius: 0.078 },
  { id: "mawid", cord: "clock", ground: "#ff6a2b", text: INK, a: WHITE, b: "#1f35d6", edge: "#b9a493", radius: 0.066 },
  { id: "mawid-in-use", cord: "lasso0", ground: "#ff6a2b", text: INK, a: WHITE, b: "#1f35d6", edge: "#b9a493", radius: 0.066 },
  { id: "waraq", cord: "paper", ground: "#ffd21f", text: INK, a: "#1f35d6", b: "#cfd6ff", edge: "#101d86", radius: 0.066 },
  { id: "waraq-in-use", cord: "lasso1", ground: "#ffd21f", text: INK, a: "#1f35d6", b: "#cfd6ff", edge: "#101d86", radius: 0.066 },
  { id: "maarifa", cord: "book", ground: "#0b3d2e", text: "#ffffff", a: "#ffb3c9", b: "#d3221a", edge: "#a9647a", radius: 0.066 },
  { id: "maarifa-in-use", cord: "lasso2", ground: "#0b3d2e", text: "#ffffff", a: "#ffb3c9", b: "#d3221a", edge: "#a9647a", radius: 0.066 },
  { id: "tasdiq", cord: "parcel", ground: "#ffb3c9", text: INK, a: "#c81e14", b: "#ffe1e8", edge: "#7c0d07", radius: 0.066 },
  { id: "tasdiq-in-use", cord: "lasso3", ground: "#ffb3c9", text: INK, a: "#c81e14", b: "#ffe1e8", edge: "#7c0d07", radius: 0.066 },
  { id: "raya", cord: "horn", ground: "#c81e14", text: "#ffffff", a: "#ffd21f", b: "#fff6d0", edge: "#a97f00", radius: 0.066 },
  { id: "raya-in-use", cord: "lasso4", ground: "#c81e14", text: "#ffffff", a: "#ffd21f", b: "#fff6d0", edge: "#a97f00", radius: 0.066 },
  { id: "case-documents", cord: "bubble", ground: "#eceef1", text: INK, a: "#1f35d6", b: "#cfd6ff", edge: "#101d86", radius: 0.066 },
  { id: "case-records", cord: "tag", ground: "#eceef1", text: INK, a: "#0f6b4c", b: "#ffb3c9", edge: "#083a29", radius: 0.066 },
  { id: "case-inspection", cord: "bolt", ground: "#eceef1", text: INK, a: "#ffc400", b: "#23252c", edge: "#a87f00", radius: 0.066 },
  { id: "case-testimony", cord: "lens", ground: "#eceef1", text: INK, a: "#23252c", b: "#ff5a1f", edge: "#000000", radius: 0.066 },
  { id: "case-incidents", cord: "bell", ground: "#eceef1", text: INK, a: "#d3221a", b: "#ffe1e8", edge: "#7c0d07", radius: 0.066 },
  { id: "case-inboxes", cord: "envelope", ground: "#eceef1", text: INK, a: "#ff4a1c", b: "#ffe1d2", edge: "#a82c0c", radius: 0.066 },
  { id: "track-record", cord: "line", ground: "#eceef1", text: INK, a: "#23252c", b: "#ff5a1f", edge: "#000000", radius: 0.11 },
  { id: "process", cord: "undone", ground: "#eceef1", text: INK, a: "#1f35d6", b: "#cfd6ff", edge: "#101d86", radius: 0.066 },
  { id: "scope", cord: "away", ground: "#eceef1", text: INK, a: "#1f35d6", b: "#cfd6ff", edge: "#101d86", radius: 0.066 },
  { id: "contact", cord: "handset", ground: "#1f35d6", text: "#ffffff", a: "#ff5a1f", b: "#ffe1d2", edge: "#a8310b", radius: 0.066 },
] as const satisfies readonly Scene[];

export type SceneId = (typeof SCENES)[number]["id"];
export const scene = (id: SceneId): Scene => SCENES.find((s) => s.id === id)!;
