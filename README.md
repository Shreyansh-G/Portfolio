# Shreyansh Gupta — Portfolio

Astro 7 static site. No backend, no database, no runtime server.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serve the built dist/ locally
```

---

## Adding content

Nothing below requires touching markup. Add a file (or a JSON entry), rebuild, done.
Every collection is schema-validated at build time, so a typo or missing field
fails the build with a clear message instead of silently rendering wrong.

### A new project

Create `src/content/projects/<slug>.md`:

```markdown
---
title: My New Project
icon: "🚀"
cat: ai              # ai | nlp | web | systems  (must match a filter button)
lang: PyTorch
langDot: python      # python | jupyter | react | ts | js | cpp
badge: "⭐ Featured" # optional
metrics: ["92% acc"] # optional
tags: [PyTorch, CUDA]
repo: "https://github.com/Shreyansh-G/my-project"
order: 9             # lower = shown first
---

One-paragraph description. This markdown body becomes the card text.
```

### A new publication

Create `src/content/research/<slug>.md`. Your name is bolded automatically
wherever it matches `SITE.author` in `src/config.ts`.

```markdown
---
title: Paper Title
venue: NeurIPS 2027
status: accepted          # accepted | ongoing
statusLabel: "✓ Accepted"
authors: ["Co Author", "Shreyansh Gupta"]
abstract: "Supports **bold**."
tags: [GNN]
link: "https://..."       # optional
featured: true            # gives it the wide highlighted card
order: 1
---
```

### A new role

Create `src/content/experience/<slug>.md`. Keep `side` alternating
(`right`, `left`, `right`, …) in `order` sequence or the timeline looks lopsided.

```markdown
---
company: "Some Lab 🔬"
role: Research Intern
roleClass: badge-research   # badge-research | badge-industry | badge-open
title: What you worked on
subtitle: "Under Prof. X"   # optional
date: Jan 2027 – Present
side: right
bullets:
  - "Supports **bold** inline markdown."
tags: [PyTorch]
order: 1
---
```

### Achievements, tech stack, roadmap, Kaggle

Single JSON arrays — add an object, keep `id` unique:

| File | Drives |
|---|---|
| `src/data/achievements.json` | Achievements grid |
| `src/data/techstack.json` | Tech Stack bars (`level` is 0–100) |
| `src/data/roadmap.json` | Career roadmap (`state`: `done` / `active` / `todo`) |
| `src/data/kaggle.json` | Kaggle notebook cards |

### Name, links, hero copy, nav

All in [`src/config.ts`](src/config.ts) — `SITE`, `LINKS`, `HERO`, `NAV_ITEMS`,
`PROJECT_FILTERS`. The résumé path, typed phrases and hero stat chips live here.

---

## Layout

```
src/
├─ config.ts            identity, links, hero copy  ← edit me first
├─ content.config.ts    collection schemas
├─ content/             projects · research · experience  (markdown)
├─ data/                achievements · techstack · roadmap · kaggle (JSON)
├─ components/          one per section + icons/
├─ layouts/Base.astro   <head>, SEO, JSON-LD, fonts
├─ pages/index.astro    section order
├─ scripts/             main.ts · three-scene.ts
├─ styles/global.css    original design, unmodified above the ADDITIONS block
└─ utils/inline-md.ts   **bold** → <strong>, HTML-escaped
public/                 résumé PDF, favicon, robots.txt
```

## Notes

- **`site` in `astro.config.mjs` must match the real deployed domain.** It is
  what `sitemap-index.xml`, `robots.txt` and the `og:url` tag are built from.
- three.js is loaded through a dynamic `import()`, so it is a separate chunk
  (~116 KB gzip) fetched after paint — and skipped entirely for visitors with
  `prefers-reduced-motion: reduce`. Critical path is ~15 KB gzip.
- Fira Code is pinned to its latin subset; the default entrypoint also ships
  Cyrillic/Greek faces this site never renders.
- `netlify.toml` sets immutable caching for `/_astro/*` plus a CSP. If you add
  a third-party script or an external image host, the CSP must be widened or
  the browser will block it.
