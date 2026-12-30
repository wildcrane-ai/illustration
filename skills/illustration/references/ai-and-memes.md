# AI art and meme remixes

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
