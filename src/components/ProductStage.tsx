"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { PRODUCTS, type Product } from "@/data/products";
import { scene } from "@/data/scenes";
import { paneClip, type Pane } from "@/lib/cord/curves";
import { aimDeck, DECKS, runDeck } from "@/lib/cord/decks";
import { Chapter, Drawing } from "./Scene";

/** The browser takes this one only if it can really play it; the mp4 is for the rest. */
const VP9 = 'video/webm; codecs="vp9"';
const COUNT = PRODUCTS.length;
const looks = PRODUCTS.map((p) => scene(p.slug));
const clips = looks.map((s) => ({ "--clip-tall": paneClip(s.cord as Pane, false), "--clip-flat": paneClip(s.cord as Pane, true) }) as CSSProperties);
const isCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Five products on one stage. The cord ties the outline of each product's object and a film of the real
 * site plays inside it. Names, arrows, arrow keys, a drag or a swipe change the product; nothing moves by itself.
 */
export function ProductStage() {
  const [on, setOn] = useState(0);
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);
  /** null: the visitor has not chosen, so it plays unless their settings ask for calm. */
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [calm, setCalm] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const films = useRef<(HTMLDivElement | null)[]>([]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stop = useRef<() => void>(() => {});
  const way = useRef(1);
  const drag = useRef<{ id: number; x: number; y: number; dx: number; at: number; live: boolean } | null>(null);
  const press = useRef({ x: 0, y: 0 });
  const plays = playing ?? !calm;

  /** Puts films and colour where the deck is: the films slide past, the cord changes shape around them. */
  const paint = useCallback(() => {
    const { from, to, t } = DECKS.products;
    films.current.forEach((el, i) => {
      if (!el) return;
      const x = i === from ? -t * way.current : i === to ? (1 - t) * way.current : null;
      el.style.visibility = x === null ? "hidden" : "visible";
      el.style.transform = x ? `translate3d(${(x * 100).toFixed(2)}%,0,0)` : "";
    });
    const mix = Math.round(Math.max(0, Math.min(1, t * 1.6 - 0.3)) * 100);
    stage.current?.closest("section")?.style.setProperty("--ground", mix ? `color-mix(in oklab, ${looks[to].ground} ${mix}%, ${looks[from].ground})` : looks[from].ground);
  }, []);

  const finish = useCallback((to: number) => {
    stop.current();
    setOn(to);
    stop.current = runDeck(DECKS.products, 1, isCalm() ? 0 : 1050, paint);
  }, [paint]);

  const go = useCallback((to: number, direction?: number) => {
    const deck = DECKS.products;
    const now = deck.t > 0.5 ? deck.to : deck.from;
    const next = (to + COUNT) % COUNT;
    if (next === now && deck.t === 0) return;
    stop.current();
    way.current = direction ?? (next > now ? 1 : -1);
    aimDeck(deck, next);
    finish(next);
  }, [finish]);

  // Films load once the stage comes into view, never for the first screen, and play only while it is on screen.
  useEffect(() => {
    const el = stage.current!;
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ?? false;
    const settle = () => setCalm(query.matches || saver);
    settle();
    query.addEventListener("change", settle);
    const close = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "-6% 0px" });
    const inside = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    close.observe(el);
    inside.observe(el);
    return () => {
      query.removeEventListener("change", settle);
      close.disconnect();
      inside.disconnect();
      stop.current();
    };
  }, []);

  useEffect(() => {
    films.current.forEach((el, i) => {
      const video = el?.querySelector("video");
      if (!video) return;
      if (i === on && seen && plays) void video.play().catch(() => {});
      else video.pause();
    });
  }, [on, seen, plays, near]);

  // A link such as /#waraq opens that product.
  useEffect(() => {
    const open = () => {
      const i = PRODUCTS.findIndex((p) => `#${p.slug}` === location.hash);
      if (i < 0) return;
      go(i);
      document.getElementById("products")?.scrollIntoView();
    };
    open();
    addEventListener("hashchange", open);
    return () => removeEventListener("hashchange", open);
  }, [go]);

  const onKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: on + 1, ArrowDown: on + 1, ArrowLeft: on - 1, ArrowUp: on - 1, Home: 0, End: COUNT - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to, e.key === "Home" ? -1 : e.key === "End" ? 1 : Math.sign(to - on));
    tabs.current[(to + COUNT) % COUNT]?.focus();
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !e.isPrimary) return;
    press.current = { x: e.clientX, y: e.clientY };
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, at: e.timeStamp, live: false };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (document.documentElement.hasAttribute("data-held")) return void (drag.current = null); // the cord itself was grabbed
    d.dx = e.clientX - d.x;
    if (!d.live) {
      if (Math.abs(d.dx) < 8 || Math.abs(d.dx) < Math.abs(e.clientY - d.y)) return;
      d.live = true;
      stop.current();
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (isCalm()) return;
    const deck = DECKS.products;
    const dir = d.dx < 0 ? 1 : -1;
    const to = (on + dir + COUNT) % COUNT;
    if (deck.to !== to || deck.from !== on) Object.assign(deck, { from: on, to });
    way.current = dir;
    deck.t = Math.min(0.96, Math.abs(d.dx) / (e.currentTarget.clientWidth * 0.8));
    paint();
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d?.live) return;
    const dir = d.dx < 0 ? 1 : -1;
    const flick = Math.abs(d.dx) / Math.max(1, e.timeStamp - d.at) > 0.4 && Math.abs(d.dx) > 24;
    if (e.type === "pointerup" && isCalm()) {
      if (Math.abs(d.dx) > 40) go(on + dir, dir);
    } else if (e.type === "pointerup" && (flick || DECKS.products.t > 0.3)) finish(DECKS.products.to);
    else stop.current = runDeck(DECKS.products, 0, 700, paint);
  };

  /** The film is a link too, but only for a press that stayed in place: a drag or a pull on the cord opens nothing. */
  const onFilm = (e: MouseEvent) => {
    if (Math.hypot(e.clientX - press.current.x, e.clientY - press.current.y) > 8) e.preventDefault();
  };

  return (
    <Chapter id="products" labelledBy="products-title" bend={0} className="stage">
      <div ref={stage} data-text={looks[on].text === "#ffffff" ? "light" : "dark"} className="stage-in wrap" style={{ color: looks[on].text }}>
        <Drawing spot="products" show={PRODUCTS[on].slug} className="stage-drawing">
          <div className="stage-touch" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <div data-films className="films">
              {PRODUCTS.map((p, i) => (
                <div key={p.slug} ref={(el) => void (films.current[i] = el)} className="film" style={{ ...clips[i], visibility: i === 0 ? "visible" : "hidden" }}>
                  {(near || i === 0) && (
                    <picture>
                      <source media="(max-width: 899px)" srcSet={`/films/${p.slug}-phone.webp`} />
                      {/* A plain img: the poster is already sized, and must match the first frame exactly. */}
                      <img src={`/films/${p.slug}.webp`} alt="" loading="lazy" decoding="async" draggable={false} />
                    </picture>
                  )}
                  {near && (
                    <video muted loop playsInline disablePictureInPicture preload="none" aria-hidden tabIndex={-1} onPlaying={(e) => e.currentTarget.setAttribute("data-ready", "")}>
                      <source media="(max-width: 899px)" src={`/films/${p.slug}-phone.webm`} type={VP9} />
                      <source media="(max-width: 899px)" src={`/films/${p.slug}-phone.mp4`} type="video/mp4" />
                      <source src={`/films/${p.slug}.webm`} type={VP9} />
                      <source src={`/films/${p.slug}.mp4`} type="video/mp4" />
                    </video>
                  )}
                  {/* For the pointer only: the named link beside the film is the one for keyboards and screen readers. */}
                  <a href={p.demoUrl} target="_blank" rel="noreferrer" className="film-link" title={`Open ${p.name}`} aria-hidden tabIndex={-1} draggable={false} onClick={onFilm} />
                </div>
              ))}
            </div>
          </div>
        </Drawing>

        <div className="stage-copy">
          <h2 id="products-title" className="stage-title">Five products I designed and built. <span className="soft">Drag, or pick one.</span></h2>
          <div className="stage-panels">
            {PRODUCTS.map((p, i) => (
              <div key={p.slug} id={`panel-${p.slug}`} role="tabpanel" aria-labelledby={`tab-${p.slug}`} data-on={i === on || undefined} inert={i !== on} className="stage-panel">
                <p>{p.name}<span className="soft">, Arabic for {p.meaning}</span></p>
                <h3 className="title mt-3">{p.headline}</h3>
                <p className="mt-5">{p.body}</p>
                <p className="soft mt-4">{p.skills}.</p>
                <p className="stage-open-wide"><OpenApp product={p} /></p>
              </div>
            ))}
          </div>
        </div>

        <div className="stage-foot">
          <p className="stage-film">
            <span>On film: {PRODUCTS[on].film}</span>{" "}
            <button type="button" className="thread" onClick={() => setPlaying(!plays)}>{plays ? "Pause" : "Play"}<span className="sr-only"> the film</span></button>
          </p>
          <p className="stage-arrows">
            <button type="button" aria-label="Previous product" onClick={() => go(on - 1, -1)}><Arrow back /></button>
            <span className="stage-open-tall"><OpenApp product={PRODUCTS[on]} /></span>
            <button type="button" aria-label="Next product" onClick={() => go(on + 1, 1)}><Arrow /></button>
          </p>
          <div role="tablist" aria-label="Products" className="stage-names" onKeyDown={onKey}>
            {PRODUCTS.map((p, i) => (
              <button key={p.slug} ref={(el) => void (tabs.current[i] = el)} id={`tab-${p.slug}`} type="button" role="tab" aria-selected={i === on} aria-controls={`panel-${p.slug}`} tabIndex={i === on ? 0 : -1} onClick={() => go(i)}>
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Chapter>
  );
}

/** The way into the live app: beside the film on wide screens, between the arrows on phones. */
function OpenApp({ product }: { product: Product }) {
  return (
    <a href={product.demoUrl} target="_blank" rel="noreferrer" className="stage-open">
      <span className="thread">Open {product.name}</span>
      <svg aria-hidden viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 27C11 19 18 13 27 5M11 6C17 7 22 7 27 5C25 10 25 15 26 21" />
      </svg>
      <span className="sr-only"> (live app, opens in a new tab)</span>
    </a>
  );
}

/** An arrow drawn like the cord: one soft stroke. */
function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 64 32" className={back ? "-scale-x-100" : ""} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18C16 13 30 14 60 16M46 4C50 10 54 14 60 16C54 18 49 22 46 28" />
    </svg>
  );
}
