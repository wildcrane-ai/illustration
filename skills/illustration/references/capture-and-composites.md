# Capture, photography, and add-on overlays

## Software screenshot

- **With source code**: copy the real product components and stylesheets into a standalone offline HTML or TSX entry, freeze live fetches and state with realistic sample data, and render to PNG so copy, theme, and layout stay editable and localizable. Follow the `ui-mockup` Skill when available.
- **Without source code**: capture the real running web app or desktop window using browser automation (Playwright/Chromium/CDP) or OS capture for sharp stills, or a screen recording workflow (`screen-demo`'s `record-web.mjs` or `record-mac.mjs` when available) to extract crisp keyframes or export short looping MP4/WebP clips of interactions.
- **Optional device & window frames**: wrap raw UI captures only when framing adds context or polish—reuse `MacBookProFrame`, `IPadProFrame`, `IPhone16ProFrame`, and `ScaledScreen` from `../assets/frames/DeviceFrames.tsx`, or responsive `MacWindowFrame` from `../assets/frames/MacWindowFrame.tsx`.
- **Real UI only**: never generate fake product interfaces with AI image models; redact sensitive data and ask for access or a recording when a screen is unreachable.

## Real photo

- **Sourcing and rights**: use supplied real photography first, or search licensed/free photography (Unsplash, Pexels, Wikimedia Commons, official press kits) and record attribution or license terms.
- **Framing and tone**: crop cleanly to the target aspect ratio around one focal subject and match color tone and contrast across sibling images.

## Callouts and before/after (add-on)

Composable overlay applicable to screenshots, photos, or code-rendered visuals.

- **Vector layer over base media**: place the base visual inside an offline HTML/SVG or TSX canvas and overlay crisp vector callouts—numbered badges, arrows, focus rings, zoomed loupes, or split before/after frames—so annotations stay sharp and editable.
- **Restrained callouts**: highlight at most 3–4 focal points per visual with 1–3 word labels and high-contrast, colorblind-safe accents.
