"use client";

import { useRef, useState } from "react";
import { CASES } from "@/data/content";
import { aimDeck, DECKS, runDeck } from "@/lib/cord/decks";
import { Drawing } from "./Scene";

/** Keeps a row where the reader tapped it while the story above it folds away. Gives up if they scroll. */
function holdStill(el: HTMLElement) {
  const top = el.getBoundingClientRect().top;
  const until = performance.now() + 700;
  let mine = true;
  const letGo = () => void (mine = false);
  const events = ["wheel", "touchmove", "keydown"] as const;
  for (const e of events) addEventListener(e, letGo, { passive: true, once: true });
  const tick = (now: number) => {
    const drift = el.getBoundingClientRect().top - top;
    if (mine && Math.abs(drift) > 0.5) scrollBy({ top: drift, behavior: "instant" });
    if (mine && now < until) requestAnimationFrame(tick);
    else for (const e of events) removeEventListener(e, letGo);
  };
  requestAnimationFrame(tick);
}

/** The client stories as an index: one open at a time, and the cord draws the one that is open. */
export function ClientIndex() {
  const [on, setOn] = useState(0);
  const stop = useRef<() => void>(() => {});

  const open = (i: number, row: HTMLElement) => {
    if (i === on) return;
    holdStill(row);
    const deck = DECKS.clients;
    stop.current();
    aimDeck(deck, i);
    setOn(i);
    stop.current = runDeck(deck, 1, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1100, () => {});
  };

  return (
    <ul className="index">
      {CASES.map((c, i) => (
        <li key={c.id} data-on={i === on || undefined}>
          <h3>
            <button type="button" aria-expanded={i === on} aria-controls={`${c.id}-story`} onClick={(e) => open(i, e.currentTarget)} className="index-row">
              <span className="verb">{c.title}</span>
              <span className="index-meta">{c.sector}<span className="soft">, {c.status}</span></span>
            </button>
          </h3>
          {i === on && <Drawing spot="clients" show={c.id} className="index-drawing" />}
          <div id={`${c.id}-story`} className="index-story" inert={i !== on}>
            <div>
              <p>{c.body}</p>
              <p className="soft mt-3">{c.skills}.</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
