<h1 align="center">WildCrane Illustration Skill</h1>

<p align="center">
  <strong>Open-source Agent Skill for accurate, low-density, publication-ready illustrations.</strong><br>
  Routes every visual to the right medium across 11 base modes, 6 optional style presets, and 2 composable add-ons, with reference-first visual direction, zero-dependency TSX frames, and built-in WebP compression.
</p>

<p align="center">
  English · <a href="README.zh.md">简体中文</a>
</p>

<p align="center">
  <a href="#quick-start">Quick Start</a> ·
  <a href="#11-visual-modes">11 Visual Modes</a> ·
  <a href="#style-presets">Style Presets</a> ·
  <a href="#frames--add-ons">Frames &amp; Add-ons</a> ·
  <a href="#how-it-works">How It Works</a> ·
  <a href="#built-in-compression">Compression</a> ·
  <a href="#license">License</a>
</p>

---

## Quick Start

Works with **any Agent Skills-compatible AI agent** — Claude Code, Codex, Cursor, Windsurf, Antigravity, OpenCode, Claude Cowork, OpenClaw, and more.

```sh
npx skills add wildcrane-ai/illustration
```

Then prompt your agent:

> Use the `illustration` skill to create 3 consistent visuals for this technical post: an editorial doodle metaphor, a benchmark bar chart, and a focused terminal snippet, compressed as WebP.

---

## 11 Visual Modes

All samples below were produced with this skill for [WildCrane](https://wildcrane.ai) — crisp WebP assets compressed via `scripts/compress-images.mjs`, with editable sources kept beside every output.

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>1. Software screenshot</strong> · <a href="skills/illustration/references/capture-and-composites.md#software-screenshot">Guide</a><br>
      <sub>Real product UI wrapped in <code>MacBookProFrame</code> — never AI-faked chrome.</sub><br><br>
      <img src="examples/01-screenshot-macbook.webp" alt="Real WildCrane Web Console board UI framed in MacBookProFrame" />
    </td>
    <td width="50%" valign="top">
      <strong>2. Real photo</strong> · <a href="skills/illustration/references/capture-and-composites.md#real-photo">Guide</a><br>
      <sub>Licensed photography cropped and toned cleanly with a bold editorial bar.</sub><br><br>
      <img src="examples/02-real-photo.webp" alt="Monochrome studio desk photograph with bold WildCrane editorial bar" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>3. Meme remix</strong> · <a href="skills/illustration/references/ai-and-memes.md#meme-remix">Guide</a><br>
      <sub>Authentic meme template remixed with crisp editorial captioning.</sub><br><br>
      <img src="examples/03-meme-remix.webp" alt="Drake meme remix contrasting blind AI diff approval with WildCrane visual Previews" />
    </td>
    <td width="50%" valign="top">
      <strong>4. Creative art</strong> · <a href="skills/illustration/references/ai-and-memes.md#creative-art">Guide</a><br>
      <sub>AI editorial cover art reserved for mood and metaphor, with generous negative space.</sub><br><br>
      <img src="examples/04-creative-art.webp" alt="Minimalist paper-cut origami crane gliding over stacked translucent blueprint sheets on matte charcoal paper" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>5. Editorial doodle &amp; sketchnote</strong> · <a href="skills/illustration/references/ai-and-memes.md#editorial-doodle-and-sketchnote">Guide</a><br>
      <sub>Hand-drawn black-ink metaphor with generous whitespace and sparse red-pen callouts.</sub><br><br>
      <img src="examples/13-editorial-doodle.webp" alt="Hand-drawn editorial ink doodle of a minimalist figure pulling a Preview brake lever on a conveyor belt with red-pen notes" />
    </td>
    <td width="50%" valign="top">
      <strong>6. Comic strip</strong> · <a href="skills/illustration/references/ai-and-memes.md#comic-strip">Guide</a><br>
      <sub>Tight 2–4 panel visual story with locked cast, clean gutters, and crisp lettering.</sub><br><br>
      <img src="examples/14-comic-strip.webp" alt="Three-panel editorial comic strip contrasting a 900-line diff avalanche with approving a visual Preview" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>7. Vector spot illustration</strong> · <a href="skills/illustration/references/code-visuals.md#vector-spot-illustration">Guide</a><br>
      <sub>Pure hand-authored SVG spot art — zero image APIs, sharp at every scale.</sub><br><br>
      <img src="examples/15-vector-spot.webp" alt="Pure code SVG one-line origami crane with misregistered Risograph color blocks over a visual preview frame" />
    </td>
    <td width="50%" valign="top">
      <strong>8. Data chart</strong> · <a href="skills/illustration/references/code-visuals.md#data-chart">Guide</a><br>
      <sub>Code-rendered zero-baseline chart using verified <code>STUDIO.md</code> line counts.</sub><br><br>
      <img src="examples/05-data-chart.webp" alt="Zero-baseline horizontal bar chart of STUDIO.md line counts across WildCrane's 10 official Studios" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>9. Terminal, code &amp; chat</strong> · <a href="skills/illustration/references/code-visuals.md#terminal-code-and-chat-snippet">Guide</a><br>
      <sub>Focused CLI trace inside <code>TerminalFrame</code> paired in an asymmetric split.</sub><br><br>
      <img src="examples/06-terminal-frame.webp" alt="Asymmetric Swiss editorial split featuring a dark TerminalFrame CLI installation and WebP compression trace" />
    </td>
    <td width="50%" valign="top">
      <strong>10. Quote &amp; evidence excerpt</strong> · <a href="skills/illustration/references/code-visuals.md#quote-and-evidence-excerpt">Guide</a><br>
      <sub>Authentic X Post Detail card sized naturally with no outer backdrop.</sub><br><br>
      <img src="examples/07-x-post-card.webp" alt="WildCrane thesis excerpt rendered in an authentic edge-to-edge XPostCard" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>11. Graphic composition</strong> <em>(default)</em> · <a href="skills/illustration/references/code-visuals.md#graphic-composition">Guide</a><br>
      <sub>Airy editorial diagrams and 2D/3D slide visuals with 1–3 word micro-labels.</sub><br><br>
      <img src="examples/08-graphic-composition.webp" alt="Swiss architectural diagram comparing an ad-hoc agent loop against WildCrane Studio visual Preview checkpoints" />
    </td>
    <td width="50%" valign="middle">
      <strong>Mode &times; Style Presets</strong> · <a href="skills/illustration/references/styles.md">styles.md</a><br><br>
      <sub>Modes stay orthogonal by medium and structure. Layer any optional preset from <a href="#style-presets">Style Presets</a> across sibling visuals to lock ground, linework, palette, and craft without bloating the mode table.</sub>
    </td>
  </tr>
</table>

---

## Style Presets

Optional lightweight recipes in [`skills/illustration/references/styles.md`](skills/illustration/references/styles.md) that pair with any base mode when no external brand reference is supplied:

| Preset | Signature look | Best modes |
| --- | --- | --- |
| **Ink doodle & red-pen notes** | Pure `#FFFFFF` ground, wobbly black ink, 40%–60% footprint, sparse vermilion/cobalt callouts | Editorial doodle & sketchnote, Comic strip |
| **Notion minimal linework** | Crisp white ground, uniform monochrome strokes with flat neutral fills and one muted accent | Editorial doodle & sketchnote, Vector spot illustration |
| **Engineering blueprint** | Paper grid or deep navy technical ground, architectural hairlines, cobalt/white drafting ink | Graphic composition, Vector spot illustration |
| **Whiteboard sketch** | Matte white board, marker/Rough.js strokes, soft highlighter fills, loose directional arrows | Graphic composition, Editorial doodle & sketchnote |
| **One-line & Risograph** | Continuous mono-weight SVG linework over slightly misregistered flat Riso color blocks | Vector spot illustration, Creative art |
| **Dark technical duotone** | Obsidian `#0B0D12` ground, `1px` structural hairlines, silver ink with one luminous accent | Graphic composition, Vector spot illustration, Terminal snippets |

---

## Frames & Add-ons

Layer zero-dependency TSX frames (`skills/illustration/assets/frames/`) or vector callouts onto any base mode only when they sharpen comprehension. `MacBookProFrame`, `TerminalFrame`, and `XPostCard` are shown in Modes 1, 9, and 10 above; the remaining frames and callout overlay are shown below:

<table>
  <tr>
    <td width="50%" valign="top">
      <strong><code>IPhone16ProFrame</code></strong> · <a href="skills/illustration/assets/frames/DeviceFrames.tsx">DeviceFrames.tsx</a><br>
      <sub>Titanium bezel, Dynamic Island, and status bar over real WildCrane mobile UI.</sub><br><br>
      <img src="examples/09-iphone-frame.webp" alt="WildCrane mobile Preview UI framed in IPhone16ProFrame on a dark studio stage" />
    </td>
    <td width="50%" valign="top">
      <strong><code>IPadProFrame</code> &amp; <code>IPadMiniFrame</code></strong> · <a href="skills/illustration/assets/frames/DeviceFrames.tsx">DeviceFrames.tsx</a><br>
      <sub>M4 iPad Pro (11&quot;/13&quot;) slim-bezel chrome plus compact iPad mini frame, portrait or landscape.</sub><br><br>
      <img src="examples/10-ipad-frame.webp" alt="WildCrane 3D diorama Preview with live review chat inside landscape M4 IPadProFrame" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><code>MacWindowFrame</code></strong> · <a href="skills/illustration/assets/frames/MacWindowFrame.tsx">MacWindowFrame.tsx</a><br>
      <sub>Clean macOS Sonoma/Sequoia app &amp; browser window chrome in light or dark themes.</sub><br><br>
      <img src="examples/11-mac-window-frame.webp" alt="WildCrane STUDIO.md native preview inside clean light MacWindowFrame with editorial rail" />
    </td>
    <td width="50%" valign="top">
      <strong>Callouts &amp; before/after</strong> · <a href="skills/illustration/references/capture-and-composites.md#callouts-and-beforeafter-add-on">Guide</a><br>
      <sub>Non-overlapping SVG focus rings and numbered pins layered over real UI.</sub><br><br>
      <img src="examples/12-callouts-overlay.webp" alt="Real WildCrane Preview and Review Chat screenshot annotated with three clean non-overlapping callouts" />
    </td>
  </tr>
</table>

| Component file | Exports | Best paired with |
| --- | --- | --- |
| [`DeviceFrames.tsx`](skills/illustration/assets/frames/DeviceFrames.tsx) | `MacBookProFrame`, `IPadProFrame`, `IPadMiniFrame`, `IPhone16ProFrame`, `ScaledScreen` | Software screenshots, responsive product demos |
| [`MacWindowFrame.tsx`](skills/illustration/assets/frames/MacWindowFrame.tsx) | `MacWindowFrame` | Web consoles, code diffs, chat cards, `STUDIO.md` views |
| [`TerminalFrame.tsx`](skills/illustration/assets/frames/TerminalFrame.tsx) | `TerminalFrame`, `TerminalLine` | CLI commands, execution traces, benchmark logs |
| [`XPostCard.tsx`](skills/illustration/assets/frames/XPostCard.tsx) | `XPostCard`, `XMediaItem`, `XQuotedPost`, `XPostMetrics` | X / Twitter post detail & feed cards with quote and 1–4 media grids |

---

## How It Works

- **Reference-first visual direction** ([`visual-direction.md`](skills/illustration/references/visual-direction.md)): Anchors every visual or series in project assets, curated style catalogs (`akb template search`, [`wildcrane-ai/carousel-styles`](https://github.com/wildcrane-ai/carousel-styles)), built-in [`styles.md`](skills/illustration/references/styles.md) presets, or open-web editorial benchmarks — extracting 5 concrete tokens (grid, typography, 60/30/10 palette, surface craft, focal hierarchy) and banning generic rounded-card AI templates.
- **Factual fidelity, legible type & social-safe branding**: One idea per canvas, verified labels and scales, no ant-sized micro-copy, no bare URLs inside social graphics, and editable sources saved beside every compressed asset.
- **Environment-adaptive tooling**:
  - **AI image generation**: Uses the host agent's native or MCP image tool first, falls back to `akb tool image`, and degrades cleanly to programmatic HTML/SVG/TSX when neither is available.
  - **Code rendering**: Uses `akb tool capture` offline when installed, or local headless Chromium / Playwright otherwise.

---

## Built-in Compression

`skills/illustration/scripts/compress-images.mjs` converts and resizes static renders to web-ready WebP (or JPG/PNG) using whichever local backend is installed (`sharp`, `cwebp`, ImageMagick, `ffmpeg`, Python Pillow, macOS `sips`, or `uv-pillow`):

```sh
node skills/illustration/scripts/compress-images.mjs fig-01.png fig-02.png
node skills/illustration/scripts/compress-images.mjs ./images --out ./webp --format webp --max-width 1200 --quality 86
```

---

## Repository Structure

```text
skills/illustration/
├── SKILL.md                              # Mode routing table, add-ons & core rules
├── references/
│   ├── visual-direction.md               # Reference-first visual system workflow
│   ├── styles.md                         # Optional Mode × Style lightweight presets
│   ├── capture-and-composites.md         # Screenshots, real photos & callout overlays
│   ├── code-visuals.md                   # Graphic compositions, vector spot art, charts, snippets & quotes
│   └── ai-and-memes.md                   # Image fallback order, memes, AI art, editorial doodles & comics
├── assets/frames/
│   ├── DeviceFrames.tsx                  # MacBook Pro, iPad Pro, iPad mini, iPhone 16 Pro & ScaledScreen
│   ├── MacWindowFrame.tsx                # Responsive macOS app/browser window frame
│   ├── TerminalFrame.tsx                 # Terminal command & log frame
│   └── XPostCard.tsx                     # X / Twitter quote card
└── scripts/
    └── compress-images.mjs               # Multi-backend WebP/JPG/PNG compressor
```

---

## Use in WildCrane

Built into WildCrane's official **Blog Post** (`blog-post`) and **Coding** (`coding`) Studios for article illustrations and UI design previews. Learn more at [wildcrane.ai](https://wildcrane.ai).

<sub>Credits: Sample 02 photo by Nadir Balcikli via Unsplash (CC0). Sample 03 base template from Imgflip (Drake Hotline Bling).</sub>

## License

[MIT License](LICENSE) © 2026 WildCrane
