# Riccardo Santarossa: portfolio

Next.js 16 (static export) + GSAP/ScrollTrigger + Lenis. Fonts: Archivo + Space Mono via `next/font`.
Design: direction "Sorgente" (Figma file "Portfolio Ric — Fase 2 direzioni", page Explorations). Research behind it: `research/`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

- **Words, links, projects:** `content/site.ts` only.
- **Deploy:** every push to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`).
- **Motion:** `components/Motion.tsx` (Lenis + cover reveals), `ActiveSpec.tsx` (source column follows the project in view), `Toc.tsx`. With `prefers-reduced-motion` none of it runs.

## Placeholders to replace (`{{...}}` in `content/site.ts`)

| Placeholder | Where |
|---|---|
| `{{email}}`, `{{linkedin}}`, `{{github}}`, `{{cv.pdf}}` | `person`. Placeholders render as plain text, not broken links. Put the CV in `public/` and use `/cv.pdf`. |
| `{{ruolo che cerchi}}` | `person.seeking`, About "Adesso" |
| FABALOUS: `{{disciplina}}`, `{{anno}}`, `{{ruolo}}`, `{{team}}`, `{{strumenti}}`, one-liner, summary, the 4 sections | `projects[0]` |
| Images | add files to `public/work/` and set `cover` (e.g. `/work/fabalous.avif`); section images are still placeholders in the template |
| `{{progetto 02}}`, `{{progetto 03}}` | `projects[1..2]`: give each a `slug` to get its case study page |
| Lab entries, About details (`{{Un esempio concreto...}}`, `{{Cosa ti ha fatto cambiare strada...}}`), contact availability | `lab`, `about`, `contact` |

Licences: Archivo and Space Mono (SIL OFL 1.1), Lenis (MIT), GSAP (Standard "no charge" licence).
