import type { CSSProperties, ReactNode } from "react";
import { scene, type SceneId } from "@/data/scenes";
import { cordBox } from "@/lib/cord/curves";

/**
 * A full-width chapter in its own colour. Layers, back to front: the colour (with a curved top edge),
 * the shared cord canvas (see CordStage), then the content.
 * `parts`: the chapter holds several scenes and marks them with data-part itself.
 */
export function Chapter({ id, labelledBy, bend = 0, parts = false, className = "", children }: { id: SceneId; labelledBy: string; bend?: number; parts?: boolean; className?: string; children: ReactNode }) {
  const s = scene(id);
  // The top edge is one long curve, different for each chapter.
  const edges = ["M0 10C25 0 60 0 100 7V10Z", "M0 4C30 13 62-2 100 10H0Z", "M0 10C38 10 55 0 100 1V10Z", "M0 1C35 0 70 12 100 6V10H0Z"];
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-scene={id}
      data-part={parts ? undefined : id}
      className={`relative ${className}`}
      style={{ "--ground": s.ground, "--text": s.text, "--thread": s.a, color: s.text } as CSSProperties}
    >
      <div aria-hidden className="absolute inset-0 bg-(--ground)">
        {id !== "top" && (
          <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[calc(100%-1px)] h-[7vw] w-full" fill={s.ground}>
            <path d={edges[bend % edges.length]} />
          </svg>
        )}
      </div>
      {children}
    </section>
  );
}

/** Where the cord draws in this chapter. The still version shows until (or unless) WebGL takes over. */
export function Drawing({ id, className = "", alt, children }: { id: SceneId; className?: string; alt?: string; children?: ReactNode }) {
  const s = scene(id);
  const [tw, th] = cordBox(s.cord, false);
  const [fw, fh] = cordBox(s.cord, true);
  return (
    <div data-cord={id} className={`drawing ${className}`} style={{ "--tw": tw, "--th": th, "--fw": fw, "--fh": fh } as CSSProperties}>
      {children}
      {s.cord !== "away" && (
        <picture className="stills">
          <source media="(min-width: 900px)" srcSet={`/cord/${id}-tall.svg`} />
          {/* A plain img: next/image does not optimise SVG and would only add a wrapper. */}
          <img src={`/cord/${id}-flat.svg`} alt={alt ?? ""} width={2400} height={2400} loading={id === "top" ? "eager" : "lazy"} draggable={false} className="still" />
        </picture>
      )}
    </div>
  );
}
