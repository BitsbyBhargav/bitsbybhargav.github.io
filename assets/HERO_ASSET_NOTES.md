# Final hero refinement — 6 December 2026

Only the hero typography and pigment accent were changed. The original locally served Playfair Display italic 600 is restored for `with a Business`, at 1.08 times the sans-serif headline size. Contact and all other editorial emphasis retain Source Serif 4. The homepage font preload now prioritises the hero face.

## Selected brush assets

- `images/mineral-pigment-feather.webp` — 1560 × 520, 135,888 bytes.
- `images/mineral-pigment-feather-small.webp` — 640 × 213, 30,130 bytes.

Generated with the built-in ImageGen tool by editing the existing original mineral pigment asset. Alpha transparency is preserved in the responsive WebP exports. The CSS renders the stroke approximately 30% larger than the preceding version, with breakpoint-specific positioning and clearance. The existing brush assets remain available for reversal.

Selected generated source: `exec-f96f364f-b1e3-450f-a146-d8c9fbc780fb.png` (original retained in the local generation archive, outside the published repository).

Both editing calls used `transparent_background: true`. No CLI or API-key workflow was used.

## Prompt set

### Initial edit

Use case: precise-object-edit. Asset type: transparent raster pigment accent for the existing portfolio hero. Edit target: the supplied mineral-teal painted sweep. Change only the painted stroke's edge character, preserving its existing broad low crescent curve, left-to-right upward sweep, natural pigment texture, broad painted body, mineral-teal colour centred on #83B6B8, and transparent negative space. Refine the rightward sweep and perimeter with fine elongated bristle strands, delicate naturally tapering filaments and softly feathered edges. It should feel like an elegant hybrid of a broad physical artist's paint stroke and a feather-inspired gesture, still unmistakably one organic paint stroke. Preserve the original orientation and approximately 3:1 wide silhouette. Keep the main belly substantial and handcrafted, with subtle pigment pooling, translucent paint and transparent gaps. Long filaments should flow with the curve rather than becoming a separate object. No literal feather illustration, no quill or central shaft, no bird shape, no detached decorations, no vector geometry, no additional colours, text, objects, shadows, paper or background. True transparent background with preserved alpha. Leave transparent clearance around the complete stroke; do not crop the tapered tips. The website will enlarge the asset by approximately 30% in CSS; do not add any website text or interface.

Input: `images/mineral-pigment.webp`.

### Targeted edge refinement (selected)

Use case: precise-object-edit. Edit target: the supplied transparent mineral-teal paint sweep. Make one targeted refinement: extend the upper-right end and the outer lower edge into several clearly visible, long, slender, separated, naturally tapered pigment strands. These should run parallel to the existing upward curve and fan very gently like fine feather barbs, with transparent slivers between strands; avoid short fuzzy fringes. A few elegant strands should stretch noticeably beyond the broad body, giving the whole gesture a feather-inspired airy silhouette. Retain a substantial broad painted crescent belly, existing organic dry-brush pigment texture, current direction, flat mineral teal #83B6B8 colour family and transparent background. It must remain a single artistic paint stroke, not a drawing of an actual feather: absolutely no central shaft, quill, bird object, separate decorative marks or extra colours. Keep irregular physical bristles and pigment pooling; no vector smoothness. Wide horizontal transparent canvas, generous clearance at tips. No text, paper, objects, shadow or background. True alpha transparency.

Input: the initial generated edit, `exec-7bba31d6-052e-4236-9766-30c5f9b6000e.png` in the same generated-images directory.
