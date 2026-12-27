---
name: change-scoping-rules
description: Change how the "Scope my project" agent decides — capabilities catalogue, pattern rules, risks, phases or the pricing table. Use when asked to tweak prices, add a capability, change which architecture is recommended, or when an eval fixture fails.
---

# Change the scoping agent's decisions (eval-driven)

Golden rule: the model only **reads** (extraction into catalogue ids) and **phrases** (summary, behind
the number guard). Every decision is deterministic code. Keep it that way.

1. Locate the change:
   - vocabulary → `src/lib/scope/catalogue.ts` (update `EXTRACT_SYSTEM` automatically picks it up)
   - offline extraction keywords → `src/lib/scope/mock.ts`
   - derivation rules (chips → capabilities) → `src/lib/scope/spec.ts::buildSpec`
   - pattern / risks / phases / fit → `src/lib/scope/plan.ts`
   - prices, day rate, multipliers → `src/data/pricing.ts` (the ONLY place numbers live)
2. Write the failing case first: a unit test in `tests/plan.test.ts` / `tests/spec.test.ts`, or a new
   fixture in `tests/fixtures/scope-evals.ts` (need → expected capabilities + pattern).
3. Implement; run `pnpm test --run`. All 8+ eval fixtures must stay green — never loosen a fixture to
   pass; if the expected answer genuinely changed, say why in the commit message.
4. A new capability needs: catalogue entry, `PRICING.capabilityDays` entry (TypeScript enforces it),
   mock keywords, at least one fixture, and (if relevant) a risk rule.
5. `pnpm lint && pnpm typecheck && pnpm test --run && pnpm build`.
