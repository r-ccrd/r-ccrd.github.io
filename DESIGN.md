# Design system: Sorgente

Split page: the **source** (black, mono, sticky, left 1/3) says who I am and the brief of what you are looking at; the **output** (light grey, right) shows the work. Under 1024 px the source becomes a collapsible bar on top, nav always visible.

## Colour (Figma Semantic, mode "3 — Sorgente")

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--grey` | #EDEDE8 | page | — |
| `--grey-2` | #DCDCD5 | panels, image placeholders | — |
| `--black` | #1A1C1A | text, source column | 14.6:1 on grey |
| `--black-60` | #5C5E58 | secondary text | 5.59:1 on grey, 4.77:1 on grey-2 |
| `--black-40` | #9EA09A | secondary text in source | 6.49:1 on black |
| `--orange` | #FF5A1F | accent in source only | 5.5:1 on black |
| `--orange-dark` | #A0330A | links on light | 6.01:1 on grey, 5.13:1 on grey-2 |

## Type

Archivo (800 display, 700 h2, 600 h3, 400 text) + Space Mono 400 (labels, code, meta). Display `clamp(3rem, …, 7rem)`, body 18 px, labels 13 px, nothing under 12 px.

## Motion (all off with `prefers-reduced-motion`)

- Lenis smooth scroll.
- Covers open from the bottom edge on enter (0.9 s, expo.out, once).
- Home: the source column shows the brief of the project in the middle of the screen; lines re-type in sequence.
- Case study: the source index marks the section being read.
