# AGENTS.md — working agreement for AI coding agents (Claude Code, Copilot, Codex…)

This repo is the **studio site** of Anouar Kherchouche: hero, range, five products, client work,
process, a scoping tool, FAQ and contact, tied together by one interactive cord (see README, "The cord").
A single Next.js 16 app (App Router, Tailwind v4, Cache Components) at the repo root.

## Golden rule (scoping tool)
The LLM **reads** (free text → typed spec of catalogue ids) and **phrases** (summary). Deterministic
TypeScript **decides**: architecture pattern, components, risks, phases, weeks and price.
Model output is sanitised against the catalogue; a phrasing that contains a number absent from the
facts is rejected and replaced by the template.

## Layout
- `src/app/` — `page.tsx` (sections), `layout.tsx` (metadata, fonts, JSON-LD), `api/scope/route.ts`
  (POST, input cap, in-memory rate limit), `opengraph-image.jpg` (redrawn by `OG=1 pnpm screenshots`), `sitemap.ts`, `robots.ts`.
- `src/lib/scope/` — `catalogue.ts` (fixed vocabulary), `spec.ts` (sanitise + derivation rules),
  `plan.ts` (decisions + estimate), `mock.ts` (offline extractor), `llm.ts` (Anthropic / OpenAI-compatible
  via fetch), `phrase.ts` (template + number guard), `pipeline.ts`, `markdown.ts`, `rate-limit.ts`.
- `src/lib/cord/` — `curves.ts` (the drawings), `engine.ts` (WebGL2 and springs), `decks.ts` (which drawing a deck shows).
- `src/components/` — `CordStage` (the one canvas), `ProductStage` (deck of films inside the cord), `ClientIndex`
  (one story open at a time), `Sections`.
- Each product has an "Open <name>" link to its live app (`demoUrl`), and its film is the same link; a drag must never open it.
- `public/films/` — loops recorded from the live product sites, with posters. Re-record when a product's front changes.
- `src/data/` — **edit content here**: `products.ts` (texts, film captions, demo URLs), `scenes.ts` (drawing and colours per scene, places on the page), `pricing.ts` (pricing table),
  `site.ts` (email, links), `content.ts` (services, track record, FAQ…).
- `tests/` — vitest unit tests + `fixtures/scope-evals.ts` (eval-style needs → capabilities/pattern).
- `scripts/screenshots.mjs` — Playwright, drives the real site into `docs/screenshots/`.

## Commands (run before you say "done")
- `pnpm lint && pnpm typecheck && pnpm test --run && pnpm build`
- `pnpm dev` / `pnpm start` — **port 3105 only**.
- `pnpm screenshots` with the site running (needs `playwright@1` installed).

## Conventions
- **No client or employer names anywhere** (code, file names, commits included). Sector descriptors only. Say what each
  story was (in production, prototype, design only) and credit the team. Examples shown with them are invented. Only real, reported numbers.
- Contact is direct: the personal email in `site.ts`, shown at the owner's request. No phone
  number, no location, no other personal details, no work email, no marketplace links.
- Provider via `STUDIO_LLM_PROVIDER` = `mock` (default) | `anthropic` | `openai`. The site, tests and
  CI must work with zero keys. Keys are server-only — never `NEXT_PUBLIC_*`.
- Design: no boxes, cards, pills or grids of tiles. Separate with space, colour, scale and the cord. One font
  (Host Grotesk), few sizes, two tones. Layers: colour (0) < cord (1) < words (2). A chapter must never create a
  stacking context. All motion must respect `prefers-reduced-motion`; the still drawings cover that and missing WebGL.
- Positioning: Senior AI/ML Architect with a PhD in artificial intelligence and a wide range. The PhD is a fact in a
  sentence, never the headline and never "Dr.". "Agent" is one skill among others, never the
  headline, title or role.
- Accessibility: one `h1`, semantic sections with `aria-labelledby`, visible focus, alt text.
- Commit style: Conventional Commits.

## Never
- Let model output set a price, a duration or a pattern directly.
- Edit `.env*` or `pnpm-lock.yaml` by hand (use `pnpm add`).
- Weaken a test or an eval fixture to make it pass.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
