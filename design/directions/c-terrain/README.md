# Direction C · Terrain (implemented)

The implementation is the site itself (`npm run dev`). This note records the system.

## Concept
Complex terrain, one coherent line across it. The hero is a generated landscape: stacked ridges
drawn as dark masses, lit along their crests by a light that follows the pointer, and one orange
route that climbs from the viewer to the summit. It is the thesis ("I turn complex problems into
coherent products") drawn instead of explained, and it borrows from endurance sport, cartography
and data visualisation rather than from the visual clichés of AI.

Every section is a plate with its own ground and its own composition. Colour is surface and
light, not trim.

## Typography
- **Instrument Sans** (variable), one family for display and reading, at regular width. Emphasis is colour only.
  A grotesk with visible character, set very large (the hero reaches 14.5rem).
- No serif and no condensed display: both were tried and read as unrefined against the terrain (owner review, round three).
- **Geist** for text, **Geist Mono** for labels, scales and readouts.

## Colour
Green leads. Deep greens are structure, bright greens are light, orange is the one signal.

| Role | Colour |
|---|---|
| Default ground | Pine at night `#0b1f18`, night `#07140f` |
| Green surfaces | British Racing `#004225`, Forest `#173f2b` |
| Green as light | Emerald `#008f59`, Jade `#00a86b`, Lime `#c4ed43` |
| Structural companions | Navy `#0e1830`, aged leather `#3a2618`, wine `#3d0f1e` |
| Paper moment | Bone `#e9e2d0` (resume, decision log) |
| Signal | Orange `#ff7a2f` (the route, the primary action, the closing plate) |
| Rare | Violet `#8b6cf0` (one data series) |
| NOW | Its own black and lime, only where the product is shown |

Each ground is a theme class (`theme-racing`, `theme-navy`, `theme-leather`, `theme-wine`,
`theme-bone`, `theme-signal`…) that redefines the same variables, so text, rules, accents and
focus rings stay legible on every surface. A fine grain lies over everything, like the tooth of
heavy paper or anodised metal.

## Composition
- Home: thesis as landscape → the person (portrait on leather, eighteen years as a chart) → NOW in
  its own colours with product screens → six capabilities as one diagram on navy → three AI plates
  in three colours, each with its own diagram → an orange closing plate.
- No two sections share a structure, width or density. Text on the home page is reduced to
  orientation; the diagrams carry the argument.
- Case study: NOW's black opening, a brief, an index plate, then fourteen full-width chapters,
  each on its own ground with a numeral 12rem tall. The decision log sits on bone as the one
  light moment.

## Motion
The landscape drifts slowly and its light follows the pointer; the route draws itself once.
It pauses off-screen and in background tabs, and under `prefers-reduced-motion` it renders one
still frame with the route complete. Everything else is hover and focus.

## Responsive
1440: asymmetric 12-column compositions. 834: two-column plates. 390: single column; the
capability diagram becomes a list under its disc; the route moves to the right edge so it never
crosses text.

## Honest weaknesses
- Only one photograph of Maickell exists (366 × 550 px), so the human presence is one portrait.
- Inner pages (AI & Product, About, Work) carry the new colour and type but are still
  text-led; the home page and the case study received the full redesign.
- The landscape is a WebGL fragment shader (2D ridges computed per pixel), with a still 2D fallback.


## Round three: the terrain beyond the hero

- Hero: ridges moved to a fragment shader, 60 fps at display rate, route on a 2D overlay.
- Trajectory: each discipline is a ridge that rises in the years it was practised.
- Capabilities: a contour map, six dotted routes to one summit.
- Page heads and the closing plate: contour fields (`TerrainContours`).
- Case study: a climb profile with a point per chapter; each chapter marks its own position.
