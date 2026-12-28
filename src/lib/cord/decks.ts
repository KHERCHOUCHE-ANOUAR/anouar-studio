/**
 * Which drawing each deck shows, and how far along a change is. Written by the components, read by the
 * cord on every frame: plain values, so that dragging never waits for a render.
 */
export interface Deck {
  from: number;
  to: number;
  /** 0: all `from`. 1: all `to`. */
  t: number;
}

export const DECKS: Record<string, Deck> = {
  products: { from: 0, to: 0, t: 0 },
  clients: { from: 0, to: 0, t: 0 },
};

/** Runs a change to its end (or back to its start) at an even pace. Returns a way to stop it. */
export function runDeck(deck: Deck, end: 0 | 1, ms: number, each: (deck: Deck) => void, done?: () => void): () => void {
  const start = deck.t;
  const span = Math.max(1, ms * Math.abs(end - start));
  let began = 0;
  let frame = 0;
  const settle = () => {
    if (end === 1) deck.from = deck.to;
    else deck.to = deck.from;
    deck.t = 0;
    each(deck);
    done?.();
  };
  if (ms === 0) {
    settle();
    return () => {};
  }
  const tick = (now: number) => {
    began ||= now;
    const x = Math.min(1, (now - began) / span);
    deck.t = start + (end - start) * x;
    if (x === 1) return settle();
    each(deck);
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

/** Starts a change to another drawing from wherever the deck is now. */
export function aimDeck(deck: Deck, to: number) {
  if (deck.t > 0.5) deck.from = deck.to;
  deck.t = 0;
  deck.to = to;
}
