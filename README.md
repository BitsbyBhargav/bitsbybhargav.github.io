# Bhargav Sonawane — Portfolio V2

A static professional portfolio and independent technology practice website. Plain HTML, CSS and JavaScript; no build step or runtime dependencies. Compatible with GitHub Pages.

Current approved palette: Soft Navy `#1E3550`, Warm Ivory `#F4EFE6` and Mineral Teal `#83B6B8`. The latest correction pass supersedes the earlier muted teal. Material sources, generated-image prompts, responsive exports and icon provenance are recorded in [asset notes](assets/ASSET_NOTES.md).

## Local preview

From this directory:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Open the loopback host on port 8765. All pages can be served directly, including with JavaScript disabled.

## Structure

- `index.html`: introduction, experience, flagship, five supporting projects, services, process, capabilities, education, leadership and contact.
- `projects/`: six project case studies.
- `assets/css/styles.css`: shared design tokens, layouts, responsive and print styles.
- `assets/js/main.js`: user-initiated video loading only. Navigation and content do not depend on scripts.
- `assets/fonts/`: locally served Latin-subset fonts and their SIL Open Font Licenses.
- `assets/images/`: genuine project evidence, favicon and social-sharing card.
- `assets/video/auditlens-demo.mp4`: website edit of the supplied demonstration.
- `robots.txt`, `sitemap.xml`: production discovery metadata.

## Editing

Edit the static HTML directly. Shared navigation, head metadata and footer markup are intentionally small and repeated across the site; update all pages when changing those components. Reuse the CSS tokens and component classes. Add a case study only when its evidence and content are ready, then update the homepage and sitemap together. Set descriptive image alt text, real image dimensions and appropriate lazy loading.

The confirmed profile information was supplied for Phase 2 on 6 December 2026. Leadership tenures are completed. Resume downloads and a professional photograph are deferred; there are no placeholder download links.

## Media provenance

The images below were inspected and converted to WebP without altering their displayed results. They are project artifacts, not newly generated dashboards. Public repository screenshots may contain sample names and figures; no employer-operational data is claimed.

| Local asset                   | Source                                                                                                                                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tradeflow-dashboard.webp`    | [TradeFlow Power BI screenshot](https://github.com/BitsbyBhargav/TradeFlow-Forecast/blob/main/assets/Screenshot%202026-07-04%20224201.png)                        |
| `tradeflow-forecast.webp`     | [Original saved model evaluation](https://github.com/BitsbyBhargav/TradeFlow-Forecast/blob/main/assets/model_evaluation.png)                                      |
| `pulseops-evaluation.webp`    | [Original saved-run confusion matrix](https://github.com/BitsbyBhargav/PulseOps/blob/main/Assets/confusion_matrix.png)                                            |
| `transactions-dashboard.webp` | [Sample-data BI report](https://github.com/BitsbyBhargav/Customer-Transaction-Analytics-/blob/main/dashboard%20images/Screenshot%202026-04-16%20234356.png)       |
| `transactions-model.webp`     | [Relational model screenshot](https://github.com/BitsbyBhargav/Customer-Transaction-Analytics-/blob/main/dashboard%20images/Screenshot%202026-04-01%20000303.png) |
| `healthcare-bi.webp`          | [Academic BI dashboard](https://github.com/BitsbyBhargav/Healthcare-Intelligence-Platform/blob/main/diagrams/Screenshot%202026-09-03%20004026.png)                |

AuditLens media comes from the user-supplied `AuditLens_LinkedIn_26s.mp4`. The website edit retains the product footage and team credit, scales to 720 × 900, and replaces the final social-post card with a case-study/demo-request ending. Poster and evidence stills are frames of that recording. The original supplied file remains untouched outside this repository.

The video has no `src` in HTML. A Play gesture assigns its source and starts playback. Without JavaScript, a direct video link and a written walkthrough remain available. A text walkthrough accompanies the visually self-contained recording; narration is not required to understand it.

The social card is an original typographic asset, not project evidence. Font binaries originate from Google Fonts; adjacent OFL files retain attribution and license terms.

`flowline-screens.webp` combines the Today, Focus and Progress reference images from Flowline’s Flutter UI tests. The screens show test data from the private project.

## Content boundaries

- AuditLens is a completed team academic application, with Bhargav as Team Lead and Primary Developer. No public application endpoint, private repository link, credentials or infrastructure identifiers are included.
- TradeFlow uses synthetic cargo records. Its case study includes the poor forecast-interval coverage alongside point-error results.
- PulseOps reports both documented evaluation runs and does not claim future failure-time prediction.
- Transaction recovery estimates are hypothetical, not actual revenue recovered.
- Healthcare distinguishes author-reported broader academic work from inspected repository files. The Streamlit interface uses a manual score, not trained-model inference.

## Review and release

The approved implementation is released through `portfolio-v2` and a pull request into `main`. GitHub Pages publishes the repository root of `main`, with HTTPS enforced. Keep `portfolio-v2` after merging. Preserve a backup reference before each production release; never force-push or rewrite production history. The V2 implementation began from `66339bd`.

Before release, verify all routes and local assets; keyboard and touch navigation; 320px, 390px, tablet and desktop layouts; disabled JavaScript; reduced motion; zero video requests before interaction; full video playback; canonical/OG/sitemap URLs; and Lighthouse performance/accessibility/SEO. Lab scores do not establish real-user INP or field performance.

## Final local review — 6 December 2026

The approved identity is frozen: Soft Navy `#1E3550`, Warm Ivory `#F4EFE6` and Mineral Teal `#83B6B8`. Manrope carries primary content and navigation, the final approved hero uses Playfair Display italic, upright Source Serif 4 provides editorial emphasis elsewhere, and DM Mono is limited to metadata. Hero asset paths and editing prompts are recorded in [hero asset notes](assets/HERO_ASSET_NOTES.md). Main descriptive text is 16px; navigation/actions are 14–15px; technical metadata is at least 12px. Materials were softened by approximately 25% and the capability section is now a responsive navy/teal grid. Existing factual project content and successful sections are retained.

| Local Chrome laboratory run | Performance | Accessibility | Best Practices | SEO |  LCP |   CLS |
| --------------------------- | ----------: | ------------: | -------------: | --: | ---: | ----: |
| Desktop                     |         100 |           100 |            100 | 100 | 0.6s |     0 |
| Mobile                      |          99 |           100 |            100 | 100 | 2.0s | 0.035 |

These are individual local lab measurements from the final readability pass, before the last approved hero adjustment; they are not real-user field results.

All six routes passed at 320, 360, 375, 390, 430, 768, 1024, 1440 and 1920px. Additional landscape, native Chrome 200% page zoom, font-failure, reduced-motion, keyboard, sticky-anchor offsets, disabled-JavaScript and full video-playback checks passed. Axe found no definite violations on all six pages at 320px and 1440px; separate texture-aware contrast calculations met 4.5:1. Static checks validated 123 local HTML references plus CSS/SVG/XML/structured metadata. Public GitHub links returned 200; LinkedIn blocked the automated client with 999. Contact URL recipients and encoding were validated without sending anything.

The complete review, screenshots, raw results and reproducible local test scripts are saved outside the website repository in `../portfolio-final-review/`, starting with `final-review.html`. That directory also preserves a full pre-polish snapshot. Earlier iteration evidence remains in the other sibling review directories.

The user approved the final visual implementation and authorised the production release on 6 December 2026. Pre-release validation includes all six routes at nine widths, the approved cursive hero and feathered stroke, media playback and contact destinations. Physical-phone, Safari, Firefox and screen-reader testing remain unverified. No other repositories are part of this release.
