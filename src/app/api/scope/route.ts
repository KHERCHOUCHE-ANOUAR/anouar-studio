import { runScope } from "@/lib/scope/pipeline";
import { createRateLimiter } from "@/lib/scope/rate-limit";
import { MAX_NEED_CHARS, validateNeed } from "@/lib/scope/spec";

// 8 proposals per visitor per 10 minutes, per server instance.
const limiter = createRateLimiter(8, 10 * 60 * 1000);
const MAX_BODY_BYTES = MAX_NEED_CHARS * 4 + 2048;

function clientKey(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? req.headers.get("x-real-ip") ?? "anonymous").trim();
}

export async function POST(req: Request) {
  const rl = limiter.check(clientKey(req));
  if (!rl.ok) {
    return Response.json(
      { error: "Too many proposals in a short time — try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  const text = await req.text();
  if (text.length > MAX_BODY_BYTES) return Response.json({ error: "Request too large." }, { status: 413 });

  let body: { need?: unknown; chips?: unknown };
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const check = validateNeed(body.need);
  if (!check.ok) return Response.json({ error: check.error }, { status: 422 });

  const proposal = await runScope(check.need, body.chips);
  return Response.json(proposal, { headers: { "Cache-Control": "no-store", "X-RateLimit-Remaining": String(rl.remaining) } });
}
