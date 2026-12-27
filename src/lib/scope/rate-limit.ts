/**
 * Fixed-window, in-memory rate limiter. Per server instance — good enough to stop a script hammering
 * a free-tier deployment; use a shared store (Upstash / Redis) if this ever needs to be strict.
 */
export interface RateLimiter {
  check(key: string, now?: number): { ok: true; remaining: number } | { ok: false; retryAfterSec: number };
}

export function createRateLimiter(limit: number, windowMs: number, maxKeys = 5000): RateLimiter {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return {
    check(key, now = Date.now()) {
      if (hits.size > maxKeys) {
        for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
        if (hits.size > maxKeys) hits.clear();
      }
      const entry = hits.get(key);
      if (!entry || entry.resetAt <= now) {
        hits.set(key, { count: 1, resetAt: now + windowMs });
        return { ok: true, remaining: limit - 1 };
      }
      if (entry.count >= limit) return { ok: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
      entry.count += 1;
      return { ok: true, remaining: limit - entry.count };
    },
  };
}
