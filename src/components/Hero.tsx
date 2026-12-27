"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PRODUCTS } from "@/data/products";

const STAGE = PRODUCTS.filter((p) => p.screenshot);

/** The first screen takes the colour of whichever product is on stage. */
export function Hero() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((n) => (n + 1) % STAGE.length), 4500);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-mist">
      {STAGE.map((p, n) => (
        <span key={p.slug} aria-hidden className={`field field-${p.slug} absolute inset-0 -z-10 transition-opacity duration-[1400ms] ${n === i ? "opacity-100" : "opacity-0"}`} />
      ))}

      <div className="mx-auto max-w-7xl px-6 pt-32 text-center sm:pt-36">
        <h1 id="hero-title" className="display mx-auto text-[clamp(3.5rem,10.4vw,9.75rem)]">
          AI agents that <br className="hidden sm:block" />finish the job.
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl">
          I’m Dr. Anouar Kherchouche, AI engineer and architect. I design, build and ship agents for regulated industries, and these are five of mine.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <a href="#scope" className="rounded-full bg-ink px-7 py-4 font-medium text-white transition-opacity hover:opacity-85">Scope your project</a>
          <a href="#products" className="border-b border-current pb-0.5 font-medium transition-opacity hover:opacity-70">See the products</a>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-3 sm:px-6">
        <div className="flex items-center gap-2 overflow-x-auto px-3 pb-4 sm:justify-center" role="group" aria-label="Product on stage">
          {STAGE.map((p, n) => (
            <button key={p.slug} type="button" aria-pressed={n === i} onClick={() => { setPlaying(false); setI(n); }} className={`eyebrow shrink-0 rounded-full border px-4 py-2.5 transition-colors ${n === i ? "border-ink bg-ink text-white" : "border-ink/40 hover:border-ink"}`}>
              {p.name}
            </button>
          ))}
          <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Pause the slideshow" : "Play the slideshow"} className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/40 hover:border-ink">
            <svg viewBox="0 0 12 12" className="size-3" fill="currentColor" aria-hidden>{playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 1l9 5-9 5z" />}</svg>
          </button>
        </div>
        <a href="#products" aria-label={`${STAGE[i].name}, ${STAGE[i].category}: see the products`} className="relative block aspect-[16/10] overflow-hidden rounded-t-[1.25rem] bg-white shadow-[0_-10px_90px_-20px_rgb(20_20_30/0.45)] sm:aspect-[16/8] sm:rounded-t-[2rem]">
          {STAGE.map((p, n) => (
            <Image key={p.slug} src={p.screenshot!} alt="" fill priority={n === 0} sizes="(min-width: 1200px) 1150px, 100vw" className={`object-cover object-top transition-[opacity,transform,filter] duration-1000 ${n === i ? "opacity-100" : "scale-[1.03] opacity-0 blur-md"}`} />
          ))}
        </a>
      </div>
    </section>
  );
}
