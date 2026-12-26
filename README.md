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
cat: ai              # ai | graph | web | systems  (must match a filter button)
lang: PyTorch
summary: "One plain-English sentence."
stat: { value: "92%", label: "accuracy" }   # optional, the one number to remember
badge: "Live"                               # optional
tags: [PyTorch, CUDA]
repo: "https://github.com/Shreyansh-G/my-project"   # optional
demo: "https://..."                                 # optional
featured: false      # true = large card at the top; give it a `visual` too
visual: ring         # optional picture: ring | match | fields | gap | liveness | checker
order: 16            # lower = shown first

# Optional case study. Setting `problem` creates /projects/<slug>/
problem: "What was hard, and for whom."
approach: ["Step one.", "Step two."]
results: ["**92%** on unseen data."]
metrics: ["Shown beside the main number"]
role: "Team lead"
note: "Any honest caveat."
---
```

### A new publication

Create `src/content/research/<slug>.md`. Your name is bolded automatically
wherever it matches `SITE.author` in `src/config.ts`.

```markdown
---
title: Paper Title
venue: NeurIPS 2027
status: accepted          # accepted | ongoing
statusLabel: "Accepted"
authors: ["Co Author", "Shreyansh Gupta"]
abstract: "Supports **bold**."
tags: [GNN]
link: "https://..."       # optional
order: 1
---
```

### A new role

Create `src/content/experience/<slug>.md`. `roleClass` and `side` are still
required by the schema but no longer change how an entry looks.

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

### Achievements, tech stack, Kaggle

Single JSON arrays — add an object, keep `id` unique:

| File | Drives |
|---|---|
| `src/data/achievements.json` | Achievements grid (`stat` is the large figure) |
| `src/data/techstack.json` | Tech Stack rows |
| `src/data/kaggle.json` | Kaggle notebook list |

### Name, links, hero copy, nav

All in [`src/config.ts`](src/config.ts) — `SITE`, `LINKS`, `HERO`, `HIRING`,
`NAV_ITEMS`, `PROJECT_FILTERS`. The résumé path lives here too.

- `HERO.finds` is the rotating "I find …" sentence; `HERO.proof` is the row of names under it.
- `HIRING` is the "What are you hiring for?" picker: three proofs and an email subject per role.

After changing the name, tagline or graduation date, change them in
`scripts/make-og.mjs` as well and run `npm run og` to redraw the link preview.

---

## Deploying

```bash
npm run build
npx netlify-cli deploy --dir=dist --no-build          # preview link
npx netlify-cli deploy --prod --dir=dist --no-build   # the real site
```

---

## Layout

```
src/
├─ config.ts            identity, links, hero copy, role picker  ← edit me first
├─ content.config.ts    collection schemas
├─ content/             projects · research · experience  (markdown)
├─ data/                achievements · techstack · kaggle · hero layers · ring puzzle
├─ components/          one per section + visuals/ (project pictures) + icons/
├─ layouts/Base.astro   <head>, SEO, JSON-LD, fonts
├─ pages/               index (section order) · projects/[slug] (case studies) · 404
├─ scripts/             main.ts, which loads the others when they are needed
├─ styles/global.css    all shared styles
└─ utils/inline-md.ts   **bold** → <strong>, HTML-escaped
public/                 résumé PDF, hero artwork, link preview, favicon, robots.txt
```

## Notes

- **`site` in `astro.config.mjs` must match the real deployed domain.** It is
  what `sitemap-index.xml`, `robots.txt` and the `og:url` tag are built from.
- No framework ships to the browser. The project pictures are drawn in SVG and
  canvas, and each one's script loads just before it is needed. Animations pause
  off screen and switch off for `prefers-reduced-motion: reduce`.
- The hero artwork is by Alexander Plaks under CC BY 4.0. Keep the credit in
  the footer and on the link preview.
- `netlify.toml` sets immutable caching for `/_astro/*` plus a CSP. If you add
  a third-party script or an external image host, the CSP must be widened or
  the browser will block it.
