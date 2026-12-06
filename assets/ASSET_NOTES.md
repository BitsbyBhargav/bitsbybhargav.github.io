# Material correction asset notes

Created for the approved local correction pass on 6 December 2026. These are brand materials, not project screenshots or technical evidence. Genuine project media remains unchanged.

## Final selected materials

- `images/mineral-pigment.webp` — original pigment artwork, generated with the built-in ImageGen tool. 1200 × 400, 83,030 bytes. The generated alpha channel is preserved.
- `images/mineral-pigment-small.webp` — 480 × 160 responsive export of the same artwork, 15,976 bytes.
- `images/ivory-maple.webp` — original generated material surface, using the built-in ImageGen tool. 1440 × 810, 64,560 bytes.
- `images/ivory-maple-small.webp` — 1024 × 576 responsive export, 26,210 bytes.
- `images/social-card.jpg` — a native HTML/CSS rendering of the portfolio typography and selected material assets, captured locally. It is a sharing graphic, not project evidence.

The original generated PNGs remain in the local Codex generated-images library. Selected exports were resized and compressed for website delivery; no project results were generated or altered. The earlier procedural fibre draft was not selected, because its rendered appearance was too linear. The preceding SVG materials remain as historical local source assets and are no longer referenced by the current design.

The hero uses a constant 48% ivory wash over the material; the gallery uses 59%. The grain remains perceptible at normal scale, while calm reading surfaces, service panels and matte navy sections remain untextured. Supporting text uses derived navy `#43576E`. Testing the darkest texture pixel under the hero wash gave a minimum supporting-text contrast ratio of approximately 5.23:1. This is separate from the automated accessibility audit.

## ImageGen prompt — pigment asset

Use case: ads-marketing. Asset type: an original transparent pigment brush asset for a premium engineering portfolio, not a logo or vector icon. Create one authentic broad, gently curved dry-brush sweep of mineral-teal pigment, colour centred on #83B6B8. Shape: a low, asymmetric horizontal crescent, a single confident physical brush gesture, slightly rising from left to right. Broad translucent painted belly, irregular natural bristle edges, subtle pigment pooling, paper-visible gaps and finely feathered ends. Sophisticated, restrained, handcrafted pigment rather than a digital swoosh or scribble. Flat top-down scan, no perspective. Composition: a single isolated sweep spanning most of a landscape canvas, generous transparent clearance around the whole gesture. Truly transparent background with retained alpha; no paper surface, no white rectangle, no cast shadow. No text, symbols, circles, extra strokes, objects or watermark. Use only the specified mineral-teal family with natural opacity variations, no navy or other pigment. It will sit beside and partly below the word 'lens.' in navy typography. Preserve open negative space above the sweep so it supports rather than competes with the headline.

Tool setting: `transparent_background: true`.

## ImageGen prompt — ivory material

Use case: photorealistic-natural. Asset type: original seamless website material background texture, not a scene or product photograph. A flat orthographic macro scan of an exceptionally fine, pale maple / whitewashed oak veneer surface. One continuous surface with long organic directional fibres, soft irregular natural grain spacing and subtle material depth. Warm ivory base colour #F4EFE6, fine fibres and pores only in closely related woody ivory #EAE2D4 and soft divider beige #D9D0C2. The overall surface remains very pale ivory, with the grain perceptible at normal screen distance and readable navy text able to sit on top. Grain should be natural, finely sanded and softly translucent, not hand-drawn hairlines or repeating sinusoidal contours. Contemporary premium architectural sample / crafted stationery material. Horizontal to gently diagonal long fibre direction. Even flat diffuse illumination, no highlights or cast shadows, no vignette, no perspective. Seamless/tileable edges and consistent brightness. No plank joints, boards, strong knots, rings, dark or brown veins, rustic distressing, scratches, objects, lettering, graphics or watermark. Restrained but clearly visible organic grain; avoid a blank cream surface or generic noise. Landscape canvas.

Tool setting: `transparent_background: false`.

## Technology identities

Python, Scikit-learn, FastAPI and Git SVG paths come from [Simple Icons](https://github.com/simple-icons/simple-icons), pinned to the `simple-icons` npm package version **16.40.0**. Local copies are in `images/technology/`, with a navy fill applied. The package's [CC0 license](https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md) is retained in `images/technology/SIMPLE-ICONS-LICENSE.md`. These identify technologies used in the documented work; the business capability symbol is an original generic chart icon, not a Power BI logo.

The four service symbols are original inline SVG line drawings. No icon library or external CDN is loaded by the website.

## Final typography refinement

Source Serif 4 replaces Playfair Display for selective upright editorial emphasis. The locally served 600-weight Latin WOFF2 comes from the Google Fonts CSS API (Source Serif 4 v15); the SIL Open Font License is retained in `fonts/sourceserif4-OFL.txt`. Original source: https://github.com/adobe-fonts/source-serif. Manrope remains the main typeface; DM Mono is limited to technical metadata. The material opacity was reduced by approximately 25% relative to the preceding pass. No new generated artwork was needed.
