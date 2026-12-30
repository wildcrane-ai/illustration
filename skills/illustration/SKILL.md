---
name: illustration
description: Choose the right visual mode and optional style preset to produce accurate, low-density, web-compressed illustrations—screenshots with device/window frames, photos, meme remixes, AI art, editorial doodles and sketchnotes, comic strips, vector spot art, data charts, code/terminal snippets, quote/X cards, and slide-like 2D/3D code graphics—for articles, docs, product pages, and social posts.
---

# Illustration

Select the best visual mode for the context, optionally apply a style preset or frame/callout add-on, and produce accurate, low-density, web-ready illustrations.

## Mode selection

Pick the base mode that matches the subject and available sources; fall back to **Graphic composition** when no specialized mode fits.

| Context | Mode | Guide |
| --- | --- | --- |
| Real product UI (with or without source code) | Software screenshot | [capture-and-composites.md](references/capture-and-composites.md#software-screenshot) |
| Real people, places, hardware, or scenes | Real photo | [capture-and-composites.md](references/capture-and-composites.md#real-photo) |
| Cultural humor or relatable punchline | Meme remix | [ai-and-memes.md](references/ai-and-memes.md#meme-remix) |
| Editorial covers, mood pieces, or art scenes | Creative art | [ai-and-memes.md](references/ai-and-memes.md#creative-art) |
| Abstract concepts, cognitive turns, or visual study notes | Editorial doodle & sketchnote | [ai-and-memes.md](references/ai-and-memes.md#editorial-doodle-and-sketchnote) |
| Sequential narratives, before/after arcs, or 2–4 panel explainers | Comic strip | [ai-and-memes.md](references/ai-and-memes.md#comic-strip) |
| Lightweight conceptual spot art, icons, or empty-state visuals | Vector spot illustration | [code-visuals.md](references/code-visuals.md#vector-spot-illustration) |
| Quantitative metrics, trends, or benchmarks | Data chart | [code-visuals.md](references/code-visuals.md#data-chart) |
| CLI output, code diffs, or prompt/chat exchanges | Terminal, code & chat snippet | [code-visuals.md](references/code-visuals.md#terminal-code-and-chat-snippet) |
| Highlighted paper, X post, or document passages | Quote & evidence excerpt | [code-visuals.md](references/code-visuals.md#quote-and-evidence-excerpt) |
| Slide-like visual combining copy, imagery, diagrams, or 2D/3D graphics (or fallback) | Graphic composition (default) | [code-visuals.md](references/code-visuals.md#graphic-composition) |

## Optional add-ons

Layer onto any base mode only when it sharpens comprehension:

- **Callouts & before/after**: overlay non-overlapping vector numbered badges, arrows, focus rings, zoomed loupes, or split before/after comparisons on screenshots, photos, or graphics, routing connectors through open whitespace ([capture-and-composites.md](references/capture-and-composites.md#callouts-and-before-after-add-on)).
- **Device & UI frames**: selectively reuse the zero-dependency TSX frames in `assets/frames/` (copy the needed file beside your TSX entry for relative offline imports)—[DeviceFrames.tsx](assets/frames/DeviceFrames.tsx) (`MacBookProFrame`, `IPadProFrame`, `IPadMiniFrame`, `IPhone16ProFrame`, `ScaledScreen`), [MacWindowFrame.tsx](assets/frames/MacWindowFrame.tsx), [TerminalFrame.tsx](assets/frames/TerminalFrame.tsx), and [XPostCard.tsx](assets/frames/XPostCard.tsx). Mount borderless UI flush inside frames without nested double edges, and size standalone social cards (such as `XPostCard`) tightly to their natural dimensions without outer backdrops.

## Visual direction (reference-first)

Before authoring code or prompts, anchor the visual system per [visual-direction.md](references/visual-direction.md): reuse project visuals or curated style catalogs (`akb template search`, open-source style kits) first, pick an optional named preset from [styles.md](references/styles.md), or inspect 1–2 high-taste open-web references for the chosen mode, extract their grid, typography, palette, surface craft, and focal hierarchy, and avoid generic rounded-card AI templates.

## Core rules

- **Visual balance first**: achieve optical balance across margins, negative space, column heights, and shared grid edges before styling—never stretch text rails with awkward empty voids, break grid alignment, or clip content against frames.
- **One idea per visual**: devote each graphic to one comparison, structure, claim, or flow; split complex subjects instead of crowding a single canvas.
- **Factual and structural fidelity**: verify every entity, containment boundary, arrow direction, number, and quote against the source before rendering; never invent product UI or distort scale.
- **Low density and legible type**: keep labels short (1–3 words in diagrams and callouts) and eliminate ant-sized micro-copy (tiny headers, footers, or decorative eyebrow tags)—either set text large enough to read cleanly at thumbnail width or omit it, leaving prose and long code in surrounding text.
- **Social-safe branding**: avoid explicit URLs or bare domains (e.g. `example.com`) inside visuals intended for social platforms, where OCR filters often throttle external-link images; use the brand name or handle instead.
- **Context-led consistency**: adapt visual style to the publication context without forcing one fixed aesthetic; keep palette, typography, aspect ratio, and stroke weight consistent across sibling visuals.
- **Editable sources**: save each visual's editable source (HTML/SVG/TSX, chart script, or base image) beside its final compressed asset.

## Render, compress, and check

- **Render code visuals**: author standalone offline HTML/SVG/TSX at explicit target dimensions with local or system fonts; render to PNG with `akb tool capture <file> -o <dir> --viewport <w>x<h>` when available, or local headless Chromium/Playwright otherwise.
- **Compress outputs**: run `node scripts/compress-images.mjs <files...>` (resolved from this Skill directory) on every final static image to produce web-ready WebP; pass `--format <jpg|png>` or `--max-width <px>` only when the destination requires it.
- **Inspect at reading size**: view every compressed output at full size and thumbnail width, checking visual balance, edge clipping, alignment, legibility, factual fidelity, and cross-image consistency; fix defects and recheck.
