<div align="center">

# anouar.studio

**I build AI agents that do real work.**

The studio site of Dr. Anouar Kherchouche (AI engineer & architect): a wall of open-source agentic
products, and a **"Scope my project" agent** that turns a few lines of text into an architecture,
a phased plan, risks and an indicative estimate.

Next.js 16 · Tailwind v4 · TypeScript · Vitest · Playwright · deploys on Vercel free tier with zero config

[![ci](https://github.com/KHERCHOUCHE-ANOUAR/studio/actions/workflows/ci.yml/badge.svg)](https://github.com/KHERCHOUCHE-ANOUAR/studio/actions/workflows/ci.yml)
![tests](https://img.shields.io/badge/tests-43%20passing-brightgreen)
![evals](https://img.shields.io/badge/scope%20evals-8%2F8-brightgreen)
![license](https://img.shields.io/badge/code-MIT-blue)

</div>

![Hero](docs/screenshots/01-hero.png)

| Product wall | Scoping agent with a filled proposal |
| --- | --- |
| ![Products](docs/screenshots/02-products-wall.png) | ![Scope agent](docs/screenshots/03-scope-agent.png) |
| **Track record by sector** | **Mobile** |
| ![Track record](docs/screenshots/05-track-record.png) | <img src="docs/screenshots/07-mobile.png" width="260" alt="Mobile"> |

The full proposal card: [`docs/screenshots/04-proposal-card.png`](docs/screenshots/04-proposal-card.png) ·
OpenGraph image (rendered by `next/og`): [`docs/screenshots/08-og-image.png`](docs/screenshots/08-og-image.png)

## The scoping agent: the model reads, the code decides

```
need + optional chips (industry, data sources, languages, timeline, budget)
  │
  ├─ validate        code    length cap 20–2000 chars, chips checked against the catalogue, rate limit
  ├─ extract         LLM     free text → { problem, capabilities[], integrations[], industry, languages }
  │                          (offline keyword mock by default; falls back to it if the model fails)
  ├─ sanitise+derive code    unknown ids dropped; 2+ languages → multilingual; regulated sector →
  │                          compliance-sensitive; named systems → integrations; voice → dialogue manager
  ├─ plan            code    ordered rules → architecture pattern · components · risks · phases (weeks)
  │                          · estimate from the public pricing table · budget / timeline fit
  └─ phrase          LLM     3–4 sentence summary — rejected if it contains any number not in the facts
```

- **Pricing is a table, not a vibe**: `src/data/pricing.ts` — day rate, base days per phase, days per
  capability, per-connector days, compliance multiplier, uncertainty band. The proposal shows the
  line-item maths.
- **Provider-agnostic, fetch only** (`src/lib/scope/llm.ts`): `STUDIO_LLM_PROVIDER=mock|anthropic|openai`.
  Default `mock` — the live site, tests and CI need zero keys. A provider without a key degrades to mock.
- **Guardrails**: input cap, in-memory rate limit (8 / 10 min / instance), body-size limit, catalogue
  sanitising, number guard on phrasing, `Cache-Control: no-store`, nothing persisted.
- **Output**: a proposal card with *Copy proposal*, *Download as Markdown* and *Discuss on Upwork*, plus
  an "under the hood" trace showing which step was model, mock or code.

## Edit the content

| What | Where |
| --- | --- |
| Products, demo URLs, screenshots | `src/data/products.ts` + `public/products/<slug>/` |
| Pricing table | `src/data/pricing.ts` |
| Upwork / LinkedIn / GitHub links, site URL | `src/data/site.ts` (Upwork is a placeholder) |
| Services, track record, credentials, process, FAQ | `src/data/content.ts` |

Track record uses **sector descriptors only** — no client or employer names, by design.

## Run it

```bash
pnpm install
pnpm dev                      # http://localhost:3105
pnpm lint && pnpm typecheck && pnpm test --run && pnpm build
```

Screenshots (site running on :3105):

```bash
npm i --no-save playwright@1 && npx playwright install chromium
pnpm screenshots              # → docs/screenshots/*.png
```

Use a real model locally: copy `.env.example` to `.env.local` and set `STUDIO_LLM_PROVIDER=anthropic`
with `ANTHROPIC_API_KEY` (default model `claude-sonnet-5-5`), or `openai` with `OPENAI_API_KEY` and an
optional `STUDIO_LLM_BASE_URL` for any OpenAI-compatible endpoint.

## Deploy

- **Vercel** (free tier): import the repo — no settings needed. Optionally set `NEXT_PUBLIC_SITE_URL`
  and the `STUDIO_LLM_*` variables.
- **Docker**: `docker build -t studio . && docker run -p 3105:3000 studio` (standalone output, non-root).

## Quality

- `tests/` — 43 vitest tests: catalogue sanitising, derivation rules, pattern rules, pricing maths,
  budget / timeline fit, risk ordering, pipeline on mock / model / failing model, number guard,
  rate limiter, Markdown export — plus **8 eval-style fixtures** (`tests/fixtures/scope-evals.ts`):
  realistic needs → expected capabilities and architecture pattern.
- CI (`.github/workflows/ci.yml`): lint, typecheck, vitest, build, Playwright screenshots artifact,
  Docker build.
- `.claude/` — hooks from the [agentic-engineering-playbook](https://github.com/KHERCHOUCHE-ANOUAR/agentic-engineering-playbook)
  (guard-bash, guard-files, secret guard, format, quality gate = `pnpm lint && pnpm test --run`) and
  two repo-specific skills. `AGENTS.md` is the working agreement for every coding agent.

## Licence

Code: [MIT](LICENSE). Content, case descriptions, screenshots and photos © 2026 Anouar Kherchouche.
