"use client";

import { useState } from "react";

/** Copies a contact detail; the button itself says when it worked. */
export function CopyButton({ value, what, className = "" }: { value: string; what: string; className?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("done");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2200);
  }

  return (
    <button type="button" onClick={copy} aria-label={`Copy ${what}`} className={className}>
      <span aria-live="polite">{state === "done" ? "Copied" : state === "failed" ? "Select it to copy" : "Copy"}</span>
    </button>
  );
}
