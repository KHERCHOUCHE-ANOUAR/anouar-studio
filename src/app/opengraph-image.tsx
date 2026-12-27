import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Dr. Anouar Kherchouche — I build AI agents that do real work.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PILLS = [
  ["Agentic systems", "#d9f26b"],
  ["RAG", "#cdbdf8"],
  ["Document intelligence", "#f9c6dd"],
  ["MLOps on Azure", "#b9dcfb"],
] as const;

// Cached so the image is prerendered at build time (Cache Components treats raw fs reads as dynamic).
async function loadDisplayFont() {
  "use cache";
  return new Uint8Array(await readFile(join(process.cwd(), "src/assets/BricolageGrotesque-ExtraBold.ttf")));
}

export default async function Image() {
  const display = (await loadDisplayFont()).buffer as ArrayBuffer;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fff8ee", color: "#15110f", padding: "64px 72px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26 }}>
          <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: 40, letterSpacing: "-0.04em" }}>
            anouar.studio
          </div>
          <div style={{ display: "flex", color: "#5b544e" }}>Dr. Anouar Kherchouche · AI engineer & architect</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Bricolage", fontSize: 112, lineHeight: 0.95, letterSpacing: "-0.05em" }}>
          <span>I build AI agents</span>
          <span>
            that do{" "}
            <span style={{ marginLeft: 26, background: "#d9f26b", padding: "0 14px", borderRadius: 18 }}>real work.</span>
          </span>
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
    { ...size, fonts: [{ name: "Bricolage", data: display, weight: 800, style: "normal" }] },
  );
}
