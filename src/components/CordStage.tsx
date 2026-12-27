"use client";

import { useEffect, useRef } from "react";
import { SCENES } from "@/data/scenes";
import { cordBox, cordCurve, type CordName } from "@/lib/cord/curves";
import type { createCord as CreateCord } from "@/lib/cord/engine";

const NODES = 900;
const FLAT = "(max-width: 899px)";
/** What the knot turns into when somebody pulls it. */
const TURNS: CordName[] = ["clock", "paper", "book", "parcel", "horn"];
const HOLD = 2600;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (x * (6 * x - 15) + 10);
};

/**
 * One canvas behind all the text. The page scrolls; the cord re-ties itself from the drawing of the
 * chapter that leaves into the drawing of the one that arrives. It can be pushed and pulled anywhere.
 */
export function CordStage() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const root = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const flatQuery = matchMedia(FLAT);
    let stop: (() => void) | undefined;
    let cancelled = false;

    async function start() {
      if (calm.matches || stop) return;
      const { createCord } = await import("@/lib/cord/engine");
      if (cancelled || calm.matches || stop) return;
      let cord: ReturnType<typeof CreateCord> = null;
      try {
        cord = createCord(canvas, NODES);
      } catch {
        // Shader trouble: the still drawings stay.
      }
      if (cord) stop = run(cord);
    }

    function run(cord: NonNullable<ReturnType<typeof CreateCord>>) {
      const curves = new Map<string, Float32Array>();
      const curve = (name: CordName) => {
        const key = `${name}${flatQuery.matches}`;
        if (!curves.has(key)) curves.set(key, cordCurve(name, NODES, flatQuery.matches));
        return curves.get(key)!;
      };
      const looks = SCENES.map((s) => ({ a: rgb(s.a), b: rgb(s.b), ground: rgb(s.ground) }));
      const spots = SCENES.map((s) => ({
        scene: s,
        anchor: document.querySelector<HTMLElement>(`[data-cord="${s.id}"]`)!,
        part: document.querySelector<HTMLElement>(`[data-part="${s.id}"]`)!,
      }));
      const target = new Float32Array(NODES * 3);
      let quality = Math.min(devicePixelRatio, innerWidth > 1500 ? 1.5 : 2);
      let W = 0;
      let H = 0;
      let frame = 0;
      let last = 0;
      let debt = 0;
      let slow = 0;
      let cleared = false;
      let scrolled = scrollY;
      let turnAt = -1e9;
      let turnNo = -1;
      let shown = false;
      let grabX = 0;
      let grabY = 0;
      let pull = 0;

      const size = () => {
        W = canvas.clientWidth;
        H = canvas.clientHeight;
        canvas.width = Math.round(W * quality);
        canvas.height = Math.round(H * quality);
      };

      /** Writes one chapter's drawing at its place on the screen into `out`. */
      const place = (index: number, name: CordName, now: number, node: number, out: number[], box: DOMRect, scale: number, sway: number) => {
        const c = curve(name);
        const x = c[node * 3];
        const y = c[node * 3 + 1];
        const z = c[node * 3 + 2];
        const reach = Math.max(0, 1 - Math.max(0, Math.hypot(x, y) - 1.6));
        const s = sway * reach;
        out[0] = (box.left + box.width / 2 - W / 2) / (H / 2) + (x * Math.cos(s) + z * Math.sin(s)) * scale;
        out[1] = (H / 2 - box.top - box.height / 2) / (H / 2) + (y + 0.02 * Math.sin(now / 900 + x * 1.5) * reach) * scale;
        out[2] = (z * Math.cos(s) - x * Math.sin(s) * 0.6) * scale;
      };
      const scaleFor = (name: CordName, box: DOMRect) => {
        // Off to the right, out of sight.
        if (name === "away") return 0.4;
        const [bw, bh] = cordBox(name, flatQuery.matches);
        return Math.min(box.width / bw, box.height / bh) / (H / 2);
      };

      const tick = (now: number) => {
        frame = requestAnimationFrame(tick);
        const dt = Math.min(100, now - last);
        last = now;
        const flat = flatQuery.matches;

        // Which two chapters are on screen, and how far along the change is.
        let i = 0;
        let t = 0;
        for (; i < spots.length - 1; i++) {
          const edge = spots[i].part.getBoundingClientRect().bottom / H;
          t = flat ? (0.82 - edge) / 0.52 : (0.98 - edge) / 0.9;
          if (t < 1) break;
        }
        t = i === spots.length - 1 ? 0 : Math.max(0, t);
        const j = Math.min(i + 1, spots.length - 1);
        const from = spots[i];
        const to = spots[j];
        const hidden = (from.scene.cord === "away" && t < 0.02) || (from.scene.cord === "away" && to.scene.cord === "away");
        if (hidden) {
          if (!cleared) cord.clear();
          cleared = true;
          scrolled = scrollY;
          return;
        }
        cleared = false;

        const boxA = from.anchor.getBoundingClientRect();
        const boxB = to.anchor.getBoundingClientRect();
        const scaleA = scaleFor(from.scene.cord, boxA);
        const scaleB = scaleFor(to.scene.cord, boxB);
        const sway = Math.sin(now / 2300) * 0.16;

        // The knot opened by a pull: becomes something useful, then ties itself up again.
        const since = now - turnAt;
        const open = i === 0 && since < HOLD + 1400 ? ease(since / 700) * (1 - ease((since - HOLD) / 1300)) : 0;
        const turned = TURNS[Math.max(0, turnNo) % TURNS.length];
        const scaleT = scaleFor(turned, boxA) * 0.92;

        const p = [0, 0, 0];
        const q = [0, 0, 0];
        for (let n = 0; n < NODES; n++) {
          const u = n / (NODES - 1);
          const k = ease(t * 1.55 - u * 0.55);
          if (k < 1) {
            place(i, from.scene.cord, now, n, p, boxA, scaleA, sway);
            if (open > 0) {
              place(i, turned, now, n, q, boxA, scaleT, sway);
              const o = Math.max(0, Math.min(1, open));
              for (let c = 0; c < 3; c++) p[c] = mix(p[c], q[c], o);
            }
          }
          if (k > 0) place(j, to.scene.cord, now, n, q, boxB, scaleB, sway);
          for (let c = 0; c < 3; c++) target[n * 3 + c] = k <= 0 ? p[c] : k >= 1 ? q[c] : mix(p[c], q[c], k);
          // A little lift half-way, so the strands pass over each other.
          target[n * 3 + 2] += Math.sin(Math.PI * k) * 0.12 * Math.sin(u * 40);
        }

        if (flat && scrollY !== scrolled) cord.shift(((scrollY - scrolled) / (H / 2)) * (t > 0 && t < 1 ? 0.5 : 1));
        scrolled = scrollY;

        debt += dt;
        for (let s = 0; debt >= 16 && s < 3; s++, debt -= 16.67) cord.step(target);
        if (debt > 50) debt = 0;

        const g = ease(t);
        const c3 = (k: "a" | "b" | "ground") => [0, 1, 2].map((c) => mix(looks[i][k][c], looks[j][k][c], g)) as [number, number, number];
        const radius = (n: number, s: number) => spots[n].scene.radius * s;
        cord.draw({
          radius: from.scene.cord === "away" ? radius(j, scaleB) : to.scene.cord === "away" ? radius(i, scaleA) : mix(radius(i, scaleA), radius(j, scaleB), g),
          a: c3("a"),
          b: c3("b"),
          ground: c3("ground"),
        });
        if (!shown) {
          shown = true;
          root.dataset.cordOn = "";
        }

        // Busy or modest graphics: give up some sharpness, never smoothness.
        slow = dt > 24 ? slow + 1 : Math.max(0, slow - 0.5);
        if (slow > 24 && quality > 0.75) {
          quality = Math.max(0.75, quality * 0.8);
          slow = 0;
          size();
        }
      };

      const world = (e: PointerEvent) => {
        cord.hand.x = (e.clientX - W / 2) / (H / 2);
        cord.hand.y = (H / 2 - e.clientY) / (H / 2);
      };
      const reach = (e: PointerEvent) => (e.pointerType === "mouse" ? 26 : 40) / (H / 2);
      const busy = (e: Event) => e.target instanceof Element && e.target.closest("a,button,input,textarea,select,summary,label");
      const move = (e: PointerEvent) => {
        world(e);
        if (cord.hand.held >= 0) pull = Math.max(pull, Math.hypot(cord.hand.x - grabX, cord.hand.y - grabY));
        else if (e.pointerType === "mouse") root.toggleAttribute("data-near", !busy(e) && cord.nearest(cord.hand.x, cord.hand.y, reach(e)) >= 0);
      };
      const down = (e: PointerEvent) => {
        world(e);
        if (busy(e) || (e.pointerType === "mouse" && e.button !== 0)) return;
        const n = cord.nearest(cord.hand.x, cord.hand.y, reach(e));
        if (n < 0) return;
        cord.hand.held = n;
        grabX = cord.hand.x;
        grabY = cord.hand.y;
        pull = 0;
        root.toggleAttribute("data-held", true);
      };
      const turn = () => {
        turnNo++;
        turnAt = performance.now();
        dispatchEvent(new CustomEvent("cord:turned", { detail: turnNo % TURNS.length }));
      };
      const up = (e: PointerEvent) => {
        if (cord.hand.held >= 0 && pull > 0.22 && scrollY < H * 0.5) turn();
        cord.hand.held = -1;
        root.removeAttribute("data-held");
        if (e.pointerType !== "mouse") cord.hand.x = 99;
      };
      const leave = () => {
        cord.hand.x = 99;
        root.removeAttribute("data-near");
      };
      const noDrag = (e: MouseEvent) => {
        if (cord.hand.held >= 0) e.preventDefault();
      };
      const visible = () => {
        cancelAnimationFrame(frame);
        if (!document.hidden) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      };
      const lost = (e: Event) => {
        e.preventDefault();
        stop?.();
        stop = undefined;
      };

      size();
      const watch = new ResizeObserver(size);
      watch.observe(canvas);
      addEventListener("pointermove", move, { passive: true });
      addEventListener("pointerdown", down);
      addEventListener("mousedown", noDrag);
      addEventListener("pointerup", up);
      addEventListener("pointercancel", up);
      addEventListener("cord:turn", turn);
      document.addEventListener("pointerleave", leave);
      document.addEventListener("visibilitychange", visible);
      canvas.addEventListener("webglcontextlost", lost);
      visible();

      return () => {
        cancelAnimationFrame(frame);
        watch.disconnect();
        removeEventListener("pointermove", move);
        removeEventListener("pointerdown", down);
        removeEventListener("mousedown", noDrag);
        removeEventListener("pointerup", up);
        removeEventListener("pointercancel", up);
        removeEventListener("cord:turn", turn);
        document.removeEventListener("pointerleave", leave);
        document.removeEventListener("visibilitychange", visible);
        canvas.removeEventListener("webglcontextlost", lost);
        for (const a of ["data-cord-on", "data-near", "data-held"]) root.removeAttribute(a);
        cord.clear();
      };
    }

    const calmChanged = () => {
      if (calm.matches) {
        stop?.();
        stop = undefined;
      } else void start();
    };
    calm.addEventListener("change", calmChanged);
    void start();
    return () => {
      cancelled = true;
      calm.removeEventListener("change", calmChanged);
      stop?.();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-1 h-lvh w-full" />;
}
