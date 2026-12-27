"use client";

import { useEffect, useState } from "react";
import { PRODUCTS } from "@/data/products";

/** The knot can be pulled by hand; this does the same from the keyboard, and says what came out. */
export function PullTheKnot({ className = "" }: { className?: string }) {
  const [turned, setTurned] = useState<number | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onTurned = (e: Event) => {
      setTurned((e as CustomEvent<number>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setTurned(null), 4200);
    };
    addEventListener("cord:turned", onTurned);
    return () => {
      clearTimeout(timer);
      removeEventListener("cord:turned", onTurned);
    };
  }, []);

  const product = turned === null ? null : PRODUCTS[turned];
  return (
    <div className={`needs-cord ${className}`}>
      <button type="button" className="thread" onClick={() => dispatchEvent(new Event("cord:turn"))}>
        Go on, pull it
      </button>
      <span role="status" className="mt-2 block min-h-[1.5em]">
        {product ? `${product.input} → ${product.output}` : ""}
      </span>
    </div>
  );
}
