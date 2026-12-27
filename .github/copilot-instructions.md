# Copilot instructions

Follow `AGENTS.md` at the repo root — it is the single source of truth for every coding agent.

Key points:
- Golden rule for the scoping agent: the LLM reads (extraction) and phrases (summary); deterministic
  TypeScript in `src/lib/scope/plan.ts` decides architecture, risks, phases and price.
- Prices live only in `src/data/pricing.ts`; products in `src/data/products.ts`; links in `src/data/site.ts`.
- No client or employer names anywhere — sector descriptors only (`src/data/content.ts`).
- Next.js 16 has breaking changes (Cache Components on): check `node_modules/next/dist/docs/` first.
- Run `pnpm lint && pnpm typecheck && pnpm test --run && pnpm build` before proposing a change as complete.
