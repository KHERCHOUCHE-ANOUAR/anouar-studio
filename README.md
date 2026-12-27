<div align="center">

# anouar.studio

**Bring me the knot.**

The site of Anouar Kherchouche, Senior AI/ML Architect with a PhD in artificial intelligence. One braided cord runs through the
whole page: it starts as a knot you can pull, draws each product as you scroll, loops around real
close-ups of it in use, comes undone step by step, and ends as a telephone.

Next.js 16 · raw WebGL2, no 3D library · Tailwind v4 · TypeScript · Vitest · Playwright · Vercel

[![ci](https://github.com/KHERCHOUCHE-ANOUAR/studio/actions/workflows/ci.yml/badge.svg)](https://github.com/KHERCHOUCHE-ANOUAR/studio/actions/workflows/ci.yml)
![tests](https://img.shields.io/badge/tests-43%20passing-brightgreen)
![evals](https://img.shields.io/badge/scope%20evals-8%2F8-brightgreen)
![license](https://img.shields.io/badge/code-MIT-blue)

</div>

![First screen: a tangled white cord on blue](docs/screenshots/01-hero.jpg)

| The cord draws a product | then frames it in use |
| --- | --- |
| ![Waraq](docs/screenshots/02-story.jpg) | ![Maarifa in use](docs/screenshots/03-in-use.jpg) |
| **How we work** | **Contact** |
| ![Process](docs/screenshots/05-process.jpg) | ![Contact](docs/screenshots/06-contact.jpg) |

More: [client work](docs/screenshots/04-client-work.jpg), [scoping tool](docs/screenshots/07-scope.jpg),
[a finished plan](docs/screenshots/08-plan.jpg), [phone](docs/screenshots/09-mobile.jpg).

## The cord

- `src/lib/cord/curves.ts`: every drawing is one stroke through hand-placed points (a Catmull-Rom
  curve, resampled at equal distances). `flat` variants are drawn for phones, not scaled down.
- `src/lib/cord/engine.ts`: about 300 lines of WebGL2. A ribbon shaded as a cylinder, a procedural
  braid, a shadow map for soft shadows on the cord and on the page, and springs so it can be pulled.
- `src/components/CordStage.tsx`: one canvas between the page colours and the words. It ties the cord
  from the drawing of the scene that leaves into the one that arrives, lowers its resolution on slow
  graphics, and stops when the cord is out of sight or the tab is hidden.
- `src/data/scenes.ts`: the drawing and the colours of each scene, in page order.
- **Without WebGL, before it starts, or with reduced motion**, still drawings of the same curves show
  instead (`public/cord/*.svg`). After changing a curve or a colour, redraw them:
  `node --experimental-strip-types scripts/cord-stills.mts`.

## The scoping tool: the model reads, the code decides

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
- **Output**: a first plan set as a letter, with *Email it to me* (prefilled mail), *Copy* and *Download*, and
  a note on which step was model, keyword reader or code.

## Edit the content

| What | Where |
| --- | --- |
| Products, demo URLs, close-ups | `src/data/products.ts` + `public/in-use/` |
| Drawings and colours per scene | `src/data/scenes.ts`, then redraw the stills |
| Pricing table | `src/data/pricing.ts` |
| Phone, email, LinkedIn, GitHub, site URL | `src/data/site.ts` |
| Range, client stories, certifications, process, FAQ | `src/data/content.ts` |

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
pnpm screenshots              # → docs/screenshots/*.jpg (OG=1 also redraws the link preview)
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
