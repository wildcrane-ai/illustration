# Visual direction (reference-first)

Avoid designing from scratch on model defaults—anchor every visual or series to a real high-taste reference or built-in style preset first.

## 1. Find a reference (in priority order)

1. **Project or user context**: reuse existing project figures, brand pages, or user-supplied references first so new visuals belong to the same system.
2. **Curated style catalogs**: search `akb template search --category carousel-style,og,ui` when `akb` CLI is available, or browse open-source style kits (such as `wildcrane-ai/carousel-styles`) to inspect proven grids, typography, and palettes.
3. **Built-in style presets**: when no external reference is supplied, pick one optional style preset from [styles.md](styles.md) and lock its tokens across sibling visuals.
4. **Open-web benchmarks by mode** (favor direct, low-friction public sources over login-walled sites):
   - **Graphic compositions & diagrams**: Stripe Blog, Anthropic Research, Linear Changelog, Vercel Blog, Bartosz Ciechanowski, Are.na public channels.
   - **Doodles, comics & vector spot art**: Notion illustrations, New Yorker cartoons, xkcd, Wait But Why, Are.na editorial illustration boards.
   - **Data charts**: Our World in Data, FT Visual Vocabulary, The Economist Graphic Detail, FlowingData, Observable Gallery.
   - **Product & terminal visuals**: Linear, Raycast, Warp, Zed, Supabase blogs/docs, Godly.
   - **Memes & photography**: Know Your Meme, Imgflip; Unsplash, Pexels, Wikimedia Commons.

## 2. Extract five visual tokens

Inspect 1–2 downloaded reference images before writing markup or prompts, and lock these five tokens across every sibling visual (adapt the visual language—never copy pixels or trademarks):

- **Grid & whitespace**: margin scale, column structure, and open breathing room.
- **Typography pairing**: display headline weight and tracking paired with crisp body and uppercase/mono micro-labels.
- **60/30/10 palette**: dominant ground, primary/muted ink contrast, and one disciplined focal accent.
- **Surface & line craft**: structural hairlines, sharp 0px editorial edges, print/halftone texture, or clean hardware chrome.
- **Focal hierarchy**: one unmistakable focal point that carries the visual takeaway in two seconds.

## 3. Avoid generic AI card clichés

- **Skip boxed-card templates**: do not default to warm-beige canvases filled with rounded white drop-shadow cards and pastel pills; prefer open gallery spreads, hairline dividers, and strong typographic contrast.
- **Anchor framed screenshots and terminals**: never float a small terminal or window in a blank void—size it with authority or pair it in an asymmetric editorial split with concise takeaways or key figures.
- **Compare against the reference**: inspect finished renders side by side with the reference image to verify visual fidelity, hierarchy, and restraint.
