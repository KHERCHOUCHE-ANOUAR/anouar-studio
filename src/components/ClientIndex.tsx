"use client";

import { useRef, useState } from "react";
import { CASES } from "@/data/content";
import { aimDeck, DECKS, runDeck } from "@/lib/cord/decks";
import { Drawing } from "./Scene";

/** The client stories as an index: one open at a time, and the cord draws the one that is open. */
export function ClientIndex() {
  const [on, setOn] = useState(0);
  const stop = useRef<() => void>(() => {});

  const open = (i: number) => {
    if (i === on) return;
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
            <button type="button" aria-expanded={i === on} aria-controls={`${c.id}-story`} onClick={() => open(i)} className="index-row">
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
