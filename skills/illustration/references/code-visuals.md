# Code-driven visuals

## Graphic composition

Default fallback when no specialized mode matches—covers slide-like combinations of typography, imagery, icons, layouts, comparisons, flows, and 2D/3D diagrams.

- **Airy editorial storytelling**: build HTML/CSS/SVG or TSX compositions (or Canvas/Three.js when true 3D perspective clarifies spatial structure) with the clarity of a strong editorial slide—generous whitespace, clear visual hierarchy, simple geometry, and clean connectors rather than dense grids of nested cards.
- **Exact structure**: verify every entity, containment boundary, grouping, and arrow direction against the source text before drawing so hierarchy and ownership match exactly.
- **Micro labels**: keep node, badge, and diagram labels to 1–3 words; leave full explanations and long code blocks in surrounding prose.
- **Style range**: match the publication context (editorial slide, clean wireframe, technical blueprint, whiteboard sketch via Rough.js, or isometric 3D; see [styles.md](styles.md)) while staying restrained and uniform across sibling visuals.
- **Reusable window chrome**: wrap embedded app previews or panels in the responsive `MacWindowFrame` from `../assets/frames/MacWindowFrame.tsx` when window framing helps structure the composition.

## Vector spot illustration

Lightweight conceptual illustrations authored directly as clean, editable SVG/TSX without calling external image models.

- **Pure vector craft**: build recognizable conceptual silhouettes, objects, or editorial emblems from deliberate SVG paths with consistent stroke weight, clean geometry, and optical alignment—never embed traced raster blobs.
- **Restrained palette and style**: pair 2–4 flat or duotone colors with one clear visual idiom (such as Notion minimal linework, continuous one-line with Risograph color blocks, bold pop geometry, or dark technical duotone from [styles.md](styles.md)).
- **Scale-safe clarity**: strip fine decorative clutter that collapses at thumbnail width and verify legibility at both full canvas and compact spot size.

## Data chart

- **Honest scale and precision**: render real numbers with code (SVG, Vega-Lite, Chart.js, ECharts, or matplotlib/altair) using accurate scales, clear units, zero baselines for bar charts, and a visible source note.
- **Highlight the takeaway**: emphasize the decisive series or comparison with color and direct value labels; strip redundant gridlines, legends, and clutter.

## Terminal, code, and chat snippet

- **Sharp typographic framing**: render CLI output, focused code diffs, or prompt/agent exchanges in offline TSX/HTML—reuse `TerminalFrame` (`../assets/frames/TerminalFrame.tsx`) for CLI runs or `MacWindowFrame` (`../assets/frames/MacWindowFrame.tsx`) for code diffs and chat cards.
- **Trim to the signal**: keep only the essential 5–15 lines or 2–4 turns, highlighting the single line or reply that proves the point.

## Quote and evidence excerpt

- **Faithful attribution**: preserve exact wording from papers, docs, emails, or social posts with visible author, source, and date; reuse `XPostCard` (`../assets/frames/XPostCard.tsx`) for X/Twitter excerpts and never alter quotes beyond clear ellipsis.
- **Focused emphasis**: apply one subtle highlight to the decisive phrase with generous breathing room around the card.
