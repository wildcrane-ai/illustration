<h1 align="center">WildCrane Illustration Skill</h1>

<p align="center">
  <strong>Open-source Agent Skill for accurate, low-density, publication-ready illustrations.</strong><br>
  Helps AI agents choose the right visual mode for the context—screenshots, real photos, meme remixes, AI art, data charts, code/terminal snippets, quote cards, or graphic compositions—with reference-first visual direction, zero-dependency TSX frames, and built-in web compression.
</p>

<p align="center">
  English · <a href="README.zh.md">简体中文</a>
</p>

<p align="center">
  <a href="#quick-start">Quick Start</a> ·
  <a href="#modes--add-ons">Modes &amp; Add-ons</a> ·
  <a href="#reference-first-visual-direction">Visual Direction</a> ·
  <a href="#examples">Examples</a> ·
  <a href="#built-in-compression">Compression</a> ·
  <a href="#license">License</a>
</p>

---

## Quick Start

Works with **any Agent Skills-compatible AI agent** — including Claude Code, Codex, Cursor, Windsurf, Antigravity, OpenCode, Claude Cowork, OpenClaw, and more.

Install with the Skills CLI:

```sh
npx skills add wildcrane-ai/illustration
```

Then prompt your agent:

> Use the `illustration` skill to create 3 consistent visuals for this technical blog post: an architecture comparison, a benchmark bar chart, and a focused terminal trace card, compressed as WebP.

---

## Why This Skill

Unconstrained illustration prompts tend to fall into two traps: AI image models hallucinate architecture boundaries and UI chrome, while code-rendered graphics collapse into generic rounded-card boxes stuffed with prose.

`illustration` fixes both with four concise principles:

- **Context-led mode routing**: Match each subject to the right medium (8 base modes + 2 composable add-ons) instead of forcing every figure into one generator.
- **Reference-first craft**: Anchor every visual or series in a real high-taste reference first (project visuals, curated style kits, or editorial benchmarks) and extract 5 concrete tokens—grid, typography, 60/30/10 palette, surface craft, and focal hierarchy.
- **Structural fidelity & low density**: Devote each figure to one clear claim or flow, verify every entity and number against the source, and keep labels to 1–3 words so figures scan at reading width.
- **Self-contained & portable**: Includes zero-dependency TSX device/window/terminal/X frames, an environment-adaptive rendering and image-generation fallback order, and a multi-backend WebP/JPG/PNG compressor.

---

## Modes & Add-ons

### 8 Base Modes

| Context | Mode | Reference |
| --- | --- | --- |
| Real product UI (with or without source code) | **Software screenshot** | [capture-and-composites.md](skills/illustration/references/capture-and-composites.md#software-screenshot) |
| Real people, places, hardware, or scenes | **Real photo** | [capture-and-composites.md](skills/illustration/references/capture-and-composites.md#real-photo) |
| Cultural humor or relatable punchline | **Meme remix** | [ai-and-memes.md](skills/illustration/references/ai-and-memes.md#meme-remix) |
| Editorial covers, visual metaphors, or art scenes | **Creative art** | [ai-and-memes.md](skills/illustration/references/ai-and-memes.md#creative-art) |
| Quantitative metrics, trends, or benchmarks | **Data chart** | [code-visuals.md](skills/illustration/references/code-visuals.md#data-chart) |
| CLI output, code diffs, or prompt/chat exchanges | **Terminal, code & chat snippet** | [code-visuals.md](skills/illustration/references/code-visuals.md#terminal-code-and-chat-snippet) |
| Highlighted paper, X post, or document passages | **Quote & evidence excerpt** | [code-visuals.md](skills/illustration/references/code-visuals.md#quote-and-evidence-excerpt) |
| Slide-like visual combining copy, imagery, diagrams, or 2D/3D graphics | **Graphic composition** *(default fallback)* | [code-visuals.md](skills/illustration/references/code-visuals.md#graphic-composition) |

### 2 Composable Add-ons

Layer onto any base mode only when it sharpens comprehension:

- **Callouts & before/after overlays**: Vector numbered badges, arrows, focus rings, zoomed loupes, or split before/after comparisons over screenshots, photos, or code graphics ([capture-and-composites.md](skills/illustration/references/capture-and-composites.md#callouts-and-before-after-add-on)).
- **Zero-dependency TSX frames** (`skills/illustration/assets/frames/`): Pure inline-styled, hook-free React/TSX components ready for offline rendering without Tailwind or extra runtime dependencies:
  - [`DeviceFrames.tsx`](skills/illustration/assets/frames/DeviceFrames.tsx) — `MacBookProFrame`, `IPadProFrame`, `IPhone16ProFrame`, `ScaledScreen`
  - [`MacWindowFrame.tsx`](skills/illustration/assets/frames/MacWindowFrame.tsx) — responsive macOS app & browser window chrome (light/dark)
  - [`TerminalFrame.tsx`](skills/illustration/assets/frames/TerminalFrame.tsx) — crisp CLI log, command, and diff frame with line highlighting
  - [`XPostCard.tsx`](skills/illustration/assets/frames/XPostCard.tsx) — faithful X / Twitter post card for social quote excerpts

---

## Reference-First Visual Direction

Before writing markup or prompts, the agent follows [visual-direction.md](skills/illustration/references/visual-direction.md):

1. Reuse existing project visuals or brand pages when available.
2. Otherwise draw from curated style catalogs (such as [`wildcrane-ai/carousel-styles`](https://github.com/wildcrane-ai/carousel-styles) or `akb template search`) or 1–2 high-taste open-web benchmarks for the chosen mode.
3. Lock 5 visual tokens across every sibling visual and check finished renders at target reading width.

### Tooling Portability

- **AI image generation & editing**: Uses the host agent's native or MCP image tool first, falls back to `akb tool image` if the WildCrane CLI (`akb`) is installed, and falls back cleanly to programmatic HTML/SVG/TSX visuals when neither is available.
- **Code rendering**: Uses `akb tool capture` when installed, or local headless Chromium / Playwright otherwise.

---

## Examples

Three sibling visuals produced with this skill for a technical blog post on AI agent tool routing—anchored to a single Swiss editorial grid, palette, and typographic system across three different modes:

| Graphic composition | Data chart | Terminal snippet (`TerminalFrame`) |
| --- | --- | --- |
| ![Architecture comparison](examples/fig-01-architecture.webp) | ![Benchmark chart](examples/fig-02-benchmark.webp) | ![Execution trace](examples/fig-03-terminal.webp) |

---

## Built-in Compression

`skills/illustration/scripts/compress-images.mjs` compresses and optionally resizes final images to web-ready WebP (or JPG/PNG) using whichever local encoder is available (`sharp`, `cwebp`, ImageMagick, `ffmpeg`, Python Pillow, macOS `sips`, or `uv-pillow`):

```sh
node skills/illustration/scripts/compress-images.mjs fig-01.png fig-02.png
node skills/illustration/scripts/compress-images.mjs ./images --format webp --max-width 1600 --quality 85
```

---

## Repository Structure

```text
skills/illustration/
├── SKILL.md                              # Mode routing table, add-ons & core rules
├── references/
│   ├── visual-direction.md               # Reference-first visual system workflow
│   ├── capture-and-composites.md         # Screenshots, real photos & callout overlays
│   ├── code-visuals.md                   # Graphic compositions, data charts, snippets & quotes
│   └── ai-and-memes.md                   # Image-generation fallback order, meme remixes & AI art
├── assets/frames/
│   ├── DeviceFrames.tsx                  # MacBook Pro, iPad Pro, iPhone 16 Pro & ScaledScreen
│   ├── MacWindowFrame.tsx                # Responsive macOS app/browser window frame
│   ├── TerminalFrame.tsx                 # Terminal command & log frame
│   └── XPostCard.tsx                     # X / Twitter quote card
└── scripts/
    └── compress-images.mjs               # Multi-backend WebP/JPG/PNG compressor
```

---

## Use in WildCrane

This skill is also built into WildCrane's official **Blog post** Studio (`blog-post`), pairing article outlining, visual review, and final delivery in one workflow. Learn more at [wildcrane.ai](https://wildcrane.ai).

---

## License

[MIT License](LICENSE) © 2026 WildCrane
