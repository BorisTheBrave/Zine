# Oatmeal Spice: adaptation notes

Article and generator by Boris the Brave. Retrieved 2 December 2026 from:

- https://www.boristhebrave.com/2026/07/05/oatmeal-spice/
- https://www.boristhebrave.com/permanent/26/07/oatmeal_spice/index.js

The article keeps the original paragraphs, emphasis, section order and four
outgoing article links. Changes are the publication credit, zine metadata,
static examples and their captions, print-friendly regeneration instructions,
and making “Onwards” a level-two heading like the other sections. Original
spelling and the approximate feature-flag probability discussion are retained.

## Illustrations

The first six illustrations each show eight actual outputs of the original
`generateSvg` and configuration factories in a four-column, two-row grid.
Each run is generated at 720 × 720, with padding 2 and the original
`withSpatialAttempts` setting, then displayed at roughly half the width of
the original two-panel layout. The larger-shapes example uses the original
scale factor of 3. The generator algorithms have not been rewritten.

For reproducibility, `Math.random` was temporarily replaced with Mulberry32
and reset before both configuration creation and placement for each panel
(one continuous random stream per panel):

| Figure           | Configuration                     | Seeds, left to right, top row then bottom row |
| ---------------- | --------------------------------- | --------------------------------------------- |
| 01-baseline      | `generateConfigBland()`           | 1, 2, 3, 4, 5, 6, 7, 8                        |
| 02-larger-shapes | `scale(generateConfigBland(), 3)` | 1, 2, 3, 4, 5, 6, 7, 8                        |
| 03-ranges        | `generateConfigRanges()`          | 9, 66, 3, 4, 5, 6, 7, 8                       |
| 04-discrete      | `generateConfigDiscrete()`        | 253, 15, 3, 4, 5, 6, 7, 8                     |
| 05-rare-variants | `generateConfigSpecials()`        | 2, 26, 3, 4, 5, 6, 7, 8                       |
| 06-correlation   | `generateConfigCorrelated()`      | 1, 2, 3, 4, 5, 6, 7, 8                        |

The first two ranges panels show a mix weighted toward moons and a reddish
color range; the first two discrete panels use the ocean and sunset palettes.
The first two rare-variant panels contrast `Tags: none` with
`Tags: no-collision`, intentionally selected rather than presented as a
representative frequency sample. Six additional runs broaden each comparison.

Figure 07 is a vector crop of the original precomputed
`field/field.svg`, using viewBox `900 900 1800 900`. The background rectangle
retains the full 3600 × 3600 dimensions. SVGs retain vector detail in print.

## Offline demo

`demo/index.html` contains all of its JavaScript and CSS inline and loads no other files. All seven
examples are embedded at their Markdown image positions in the web article.
The six comparison figures start with the same seeded eight-run grids as the
static SVGs. Each image can be regenerated independently by clicking or
pressing Enter/Space; hover or focus shows its settings. The spatial example
remains one large image, with panning, zooming, regeneration and local tooltips.
Opening the demo directly still offers a selector and a regeneration button.
Generation, panning and zooming run locally.

The inline JavaScript is an unminified classic-script bundle of the original generator
modules and a small selection/control wrapper. It was bundled with esbuild
(`--bundle --format=iife --target=es2020`), with the inline-figure controls added
to the bundle. The original spatial SVG and anchor metadata are embedded in
the demo, so `loadCachedField` reads them without fetching files. Its initial
view matches the static crop; subsequent clicks generate locally. A guard in
`tryPlaceShape` also skips nonpositive
or nonfinite radii: the original rare empty field regions can otherwise
produce zero-radius crescents with invalid SVG coordinates. The original
generation choices and probabilities are preserved. The base CSS comes from
the same website directory; the wrapper adds responsive layout and controls.

Using a classic script avoids module/CORS requirements in the zine's opaque
iframe sandbox. No CDN, external network requests, eval, dynamic code
construction, storage, popups, forms or navigation are required. The build's
injected CSP and existing iframe sandbox remain unchanged. Open the local
`demo/index.html` directly for a standalone offline copy, or use the article's
inline figures to test it under the real sandbox. The optional
`demo.inline` metadata maps Markdown images to sandboxed demo fragments. The
static images remain available for print and when JavaScript is disabled.
