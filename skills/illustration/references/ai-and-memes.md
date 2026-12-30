# AI art, doodles, comics, and meme remixes

## Image-generation fallback order

1. **Agent or MCP image tool (default)**: use the host agent's native or MCP image generation/editing capability first.
2. **`akb` CLI fallback**: if the host has no image tool, check whether `akb` CLI is available and run `akb tool image` (pass `--ref <file>` for edits or style references).
3. **Programmatic fallback**: if neither is available or generation fails, stop trying to generate pixels, state the fallback, and switch to a programmatic visual—HTML/SVG captioning over the downloaded meme template or a [Graphic composition](code-visuals.md#graphic-composition).

## Meme remix

- **Start from a real meme**: search the web for an authentic, recognizable meme template that fits the punchline, and inspect the reference image before editing so the visual cue stays intact.
- **Remix cleanly**: adapt the reference with image-to-image editing (per the fallback order above) to place the topic's subjects into the scene, or layer crisp HTML/SVG caption typography on the base template when only text changes.
- **Protect legibility**: avoid generating generic fake memes from scratch, and verify all caption text is spelled accurately and readable at feed width.

## Creative art

- **Use for metaphor and mood**: reserve AI image generation (per the fallback order above) for editorial covers, conceptual metaphors, and atmospheric scenes—never for exact architecture diagrams, data charts, or product UI.
- **Consistent art direction**: lock a shared medium, palette, lighting, and negative constraints across sibling visuals, passing reference images when supported so multiple illustrations read as one series.
- **Calm composition**: favor one focal subject with generous negative space, and avoid baking small or dense text into generated pixels.

## Editorial doodle and sketchnote

- **Active visual metaphor**: turn one abstract judgment or cognitive shift into a concrete physical action performed by an original minimalist figure or prop—never paste a passive mascot in a corner or copy a third-party trademarked character.
- **Clean ink and breathing room**: use a pure white or soft paper ground, loose hand-drawn black linework, generous whitespace (main subject occupies 40%–60% of the frame), and sparse handwritten callouts in one or two contrasting ink accents.
- **Plan before rendering**: pick the core metaphor and short 1–3 word annotations first; render with AI image generation (or editable SVG/Rough.js ink sketches when exact typography or diagram accuracy is critical) and overlay crisp labels when generated handwriting blurs.

## Comic strip

- **Tight 2–4 panel arc**: devote the strip to one setup, contrast, or cause-and-effect twist so every panel reads clearly at feed width—avoid dense multi-page grids or walls of speech bubbles.
- **Locked cast and gutter rhythm**: keep character silhouette, line weight, palette, and panel gutters consistent across frames (via a single multi-panel prompt or shared reference image), and avoid copying copyrighted characters.
- **Crisp lettering**: keep speech or caption lines under 8 words per panel, and layer vector/HTML captions or speech bubbles over clean art whenever image models distort text.
