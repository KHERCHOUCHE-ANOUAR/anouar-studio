"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/data/products";
import { lassoClip } from "@/lib/cord/curves";
import { Drawing } from "./Scene";

/** Real close-ups of a product, inside a loop of the cord. Choosing a feature changes the close-up. */
export function InUse({ product: p, index, right }: { product: Product; index: number; right: boolean }) {
  const [on, setOn] = useState(0);
  const clip = `loop-${p.slug}`;
  return (
    <>
      <Drawing id={`${p.slug}-in-use`} className={right ? "desk:order-2" : ""}>
        <svg aria-hidden width="0" height="0" className="absolute">
          <clipPath id={clip} clipPathUnits="objectBoundingBox">
            <path d={lassoClip(index)} />
          </clipPath>
        </svg>
        <div className="shots" style={{ clipPath: `url(#${clip})` }}>
          {p.features.map((f, i) => (
            <Image key={f.image} src={`/in-use/${f.image}.webp`} alt={i === on ? f.alt : ""} aria-hidden={i !== on} width={1360} height={1020} sizes="(min-width: 900px) 58vw, 95vw" data-on={i === on || undefined} draggable={false} className="shot" />
          ))}
        </div>
      </Drawing>
      <div className="copy">
        <ul className="space-y-4">
          {p.features.map((f, i) => (
            <li key={f.image}>
              <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} className="feature">
                <span className="detail block font-medium">{f.title}</span>
                <span className="mt-1 block">{f.body}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="soft mt-10">{p.skills}.</p>
        <p className="mt-6">
          <a href={p.demoUrl} target="_blank" rel="noreferrer" className="thread font-medium">
            Try {p.name} yourself<span className="sr-only"> (live demo, opens in a new tab)</span>
          </a>
        </p>
      </div>
    </>
  );
}
