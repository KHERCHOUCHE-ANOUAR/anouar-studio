import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Dr. Anouar Kherchouche — AI agents that finish the job.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PILLS = [
  ["Agentic systems", "#ffffff"],
  ["RAG", "#ffffff"],
  ["Document intelligence", "#ffffff"],
  ["MLOps on Azure", "#ffffff"],
] as const;

// Cached so the image is prerendered at build time (Cache Components treats raw fs reads as dynamic).
async function loadDisplayFont() {
  "use cache";
  return new Uint8Array(await readFile(join(process.cwd(), "src/assets/Newsreader-Display.ttf")));
}

export default async function Image() {
  const display = (await loadDisplayFont()).buffer as ArrayBuffer;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: "#cfd9cf", backgroundImage: "linear-gradient(115deg, #6fb7b4 0%, #cfd9cf 48%, #ff9d63 100%)", color: "#14151c", padding: "64px 72px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26 }}>
          <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 40, letterSpacing: "-0.04em" }}>
            anouar.studio
          </div>
          <div style={{ display: "flex", color: "#14151c" }}>Dr. Anouar Kherchouche · AI engineer & architect</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Newsreader", fontSize: 148, lineHeight: 0.95, letterSpacing: "-0.03em" }}>
          <span>AI agents that</span>
          <span>finish the job.</span>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 26 }}>
          {PILLS.map(([label, bg]) => (
            <div key={label} style={{ display: "flex", background: bg, borderRadius: 999, padding: "10px 22px" }}>
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Newsreader", data: display, weight: 400, style: "normal" }] },
  );
}
