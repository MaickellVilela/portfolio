# Direction D · Instrument

A static prototype of two pages, `index.html` (home) and `case-study.html` (NOW), in plain HTML, CSS and a small vanilla script. No build step, no CDN, no external requests. It opens from disk (`file://`); every path is relative.

```
d-instrument/
  index.html          home
  case-study.html     NOW case study
  styles.css          one stylesheet for both pages
  script.js           canvas "masses", reading gauge, reveals (575 lines, no dependencies)
  fonts/              Archivo and Martian Mono, variable, latin + latin-ext woff2 (244 KB)
  img/                product images, the NOW mark, the colour portrait (280 KB)
```

## Concept

The portfolio as a precision instrument: one continuous dark world, built like a well-made object. The ground is a green-black. Large slabs of racing, pine, forest and military green are the surfaces. Light comes out of the seams between dense dark masses. Engraved scales, tick marks, a dial, serial plates and machined corners are the graphic language, and each one carries information. The trajectory is a real 2008–2026 scale. The capabilities are an assembly drawing whose layers link to their evidence. The reading position is a needle on a gauge.

The visual idea comes from the owner's own stated taste: *dense, dark, repeated masses with light leaking from the seams; no thin wireframes.* The masses are the hero. The same idea of light leaking from seams comes back at smaller scale in each section: between the plates of the capability assembly, between the three AI windows, between the NOW phones (in NOW's lime), and in the closing wall.

## Typography

| Role | Face | Setting |
|---|---|---|
| Display | Archivo variable | width 62%, weight 820–850, uppercase, line-height 0.78–0.84. Hero "COHERENT": `clamp(5rem, 0.5rem + 17.6vw, 21rem)`, which is 261 px (18.2vw) at 1440 and 83 px (21.3vw) at 390 |
| Headings (h2/h3) | Archivo | width 66–76%, weight 780–820, uppercase |
| Labels | Archivo | width 125% (expanded), weight 640, 0.75rem, tracking 0.14em, uppercase |
| Readouts, figure numbers, dates, scales | Martian Mono variable | width 75–87.5%, 0.625–0.75rem, uppercase, tracking 0.06em |
| Body | Archivo | width 92–100%, 1–1.25rem, line-height 1.35–1.6 |

Self-hosted from Fontsource (`@fontsource-variable/archivo`, `@fontsource-variable/martian-mono`, wdth axis files), latin and latin-ext subsets only. The arrow glyph (U+2192) is not in the latin subset, so arrows are an inline SVG `<symbol>`. The ↓ and ↑ in two diagram labels fall back to a system font.

## Palette

Hierarchy: **green ground and slabs** carry the page; **acid/lime** is light; **orange** is the single most important thing in each view (hero CTA, the founder role in the trajectory, the e-mail, the validation gates, the reversals, "not measured, and not claimed"); off-white is text, never a surface. NOW's black and lime appear only inside NOW's own blocks. Leather, denim and wine are defined as tokens but deliberately not used in this version (see weaknesses).

| Token | Hex | Use |
|---|---|---|
| ground | `#06110c` | page ground, green-black |
| ground-2 | `#0a1712` | abridged chapter bands |
| graphite | `#101d17` | capabilities, chapter 09 |
| graphite-2 | `#15261e` | panels, table rows |
| racing | `#004225` | presence slab, brief, chapter 13 |
| racing-deep | `#00341d` | trajectory instrument, case-page close |
| pine | `#123c34` | chapter 03 |
| forest | `#173f2b` | chapter 06 |
| military | `#3d5024` | AI section |
| military-deep | `#27340f` | AI windows |
| moss | `#365b2c` | reserved |
| emerald / jade / mineral | `#008f59` `#00a86b` `#248c68` | light only (canvas lamps, floor glow) |
| leaf | `#649d32` | reserved |
| acid | `#a3d92d` | light, numerals, bars |
| lime | `#c4ed43` | light, emphasis in headings |
| signal (orange) | `#ff6b1a` | the one thing per view |
| signal, lifted | `#ff8a45` | orange text on racing green only |
| ink / ink-2 / ink-3 | `#edf0e6` `#c3cfc6` `#9db0a3` | text |
| NOW black / ink / grey / lime | `#0a0a0a` `#f4f4f5` `#a1a1aa` `#a8f41b` | NOW's blocks only |

### Contrast (WCAG 2.x, computed)

Two measurements were made with Playwright.

**1. Every text node on flat surfaces.** The script walks all visible text, composites its colour over the nearest opaque background, and lists each pair. Lowest pairs that carry content (desktop, both pages):

| Text on surface | Ratio |
|---|---|
| lime `#c4ed43` on military `#3d5024` (large heading) | 6.55 |
| orange `#ff6b1a` on ground (e-mail, reversal labels) | 6.74 |
| `#160801` on orange (rev tag, gate text) | 6.89 |
| `#120802` on orange (primary button) | 6.94 |
| acid on forest (chapter numeral) | 7.02 |
| ink-2 on racing (labels) | 7.23 |
| ink-2 on forest / pine (figure captions) | 7.33 / 7.59 |
| NOW grey `#a1a1aa` on NOW black | 7.72 |
| ink-2 on military-deep | 8.24 |
| ink-3 on ground (abridged chapter numbers) | 8.39 |
| ink on military | 7.68 |
| ink on racing / pine / forest / graphite / ground | 10.08 / 10.58 / 10.22 / 15.05 / 16.65 |
| NOW black on NOW lime (NOW button) | 14.73 |
| lifted orange `#ff8a45` on racing ("not measured, and not claimed") | 4.97 |

Pairs below 4.5 that remain are intentional and decorative, all `aria-hidden`: the embossed name behind the portrait (1.26, a tone-on-tone emboss), the outlined chapter numerals in the abridged bands (fill equals the background; only the 1px stroke shows), and the decision-timeline tick labels, which the script reads against the tick's own acid fill although they sit on the dark ground.

Palette matrix (ratios of each text colour on each surface), for reference: ink-3 is only used on ground and graphite, where it is 8.39 and 7.58; on military it would be 3.87, so it is not used there. Orange on racing is 4.08, which is why the lifted orange exists.

**2. Text over the live canvas (hero).** Text over a moving light source cannot be checked with one background colour. Method: one screenshot with the glyphs made transparent (halos, grain and scrims kept), one with only the glyphs in white on black as a mask; then every background pixel within 4 px of a glyph is compared with the text colour. Results with reduced motion (static frame):

| Element | 1440 px | 834 px | 390 px |
|---|---|---|---|
| Name (large) | min 9.49, median 16.18 | min 6.50 | min 2.88, 0.48% of edge pixels < 4.5 |
| Role label (on its own plate) | 16.65 | 16.65 | 16.65 |
| "I turn complex problems into" | median 16.17, 0.33% < 4.5, min 2.42 | min 12.92 | min 6.44 |
| "COHERENT" | median 11.13, 0.25% < 4.5, min 2.48 | min 9.47 | median 10.88, 0.55% < 4.5, min 1.70 |
| "products.", supporting line | min ≥ 11.3 | min ≥ 13.1 | min ≥ 11.4 |

So at least 99.45% of glyph-edge pixels pass 4.5:1 everywhere; the failures are single pixels where a lit seam crosses a letter. They are held down by a tight dark halo on the display type (2–3 px of ground colour, then soft falloff) and by a solid plate behind the small role label.

## Grid

- 12 columns between named lines: `[full-start] margin [c-start] 12 × 1fr [c-end] margin + gauge [full-end]`.
- Margin `clamp(20px, 4.6vw, 76px)`, gutter `clamp(16px, 2vw, 32px)`.
- From 1100 px a 64 px gauge column on the right holds the fixed reading gauge; the right margin includes it so nothing sits under it.
- Sections break the container on purpose: the trajectory instrument and the AI triptych bleed to half a margin, the NOW phones run off the right edge, the giant embossed name and the hero masses are full-bleed, the case opening image spans the viewport.

## Composition, section by section

**Home**
1. **Hero**: full-viewport canvas wall; name and positioning top left, a live VIEW/LIGHT readout top right; the thesis at the bottom, with "COHERENT" at about 18vw, standing on the floor line of the wall. One orange button.
2. **Presence** (racing slab): the name embossed at 15vw across the slab, the colour portrait (366 px source, shown at most 360 CSS px) with an SVG duotone into the greens, the about-page line, three readouts (since 2008, degree 2017, based UTC−3). Then **Instrument 02**: a 2008–2026 scale with one channel per discipline, bars from the role history, a hatched band for the mixed early years, the degree and the founding of NOW as marks, and the NOW bar in orange.
3. **NOW** (NOW black and lime only): the NOW mark, title, three numbers, the honest status line, a lime pill button, three App Store screenshots in a staggered row with lime light leaking between them.
4. **Capabilities** (graphite): an isometric assembly drawing of six stacked plates with light between them, engraved labels on the plates and a dial on the top plate; leader lines to six labels, each with its evidence line and a link into the case study. Hover or focus on a label turns the matching seam orange.
5. **AI** (military): three windows separated by seams of light, each with its own diagram: a sentence becoming step bars; a product frame with models, tools, agents and protocols plus cost, safety and quality gauges with an orange limit; one accountable person with five platform agents, a task line down and a dashed hand-back line up.
6. **Close**: "Tell me about the problem." in very large type, the e-mail in orange, three links, and a second canvas: a low wall at the bottom of the screen with light rising from it.

**Case study**: a black NOW opening (title in NOW's white and lime, a reading plate "14 chapters / 6 in full here / status as of 14 Dec 2026", the share image as a wide band); the brief as a machined spec plate beside three lettered statements; a chapter index drawn as a scale (full chapters marked in acid); then chapters alternating slabs (pine, forest, racing, graphite, ground, racing) with abridged chapters as quiet bands in between. Diagrams redesigned: the ecosystem as layers with the core in the middle; the surfaces as a rack; Apple Watch and Garmin side by side; two pipelines with orange validation gates; the evaluation as bars to 18/18 and 10/10; the agent organisation; seven governance modules; a gauge for the corrected 95.8%; all fifteen decisions on one 91-day scale with the two reversals as orange arcs, then the full decision table; status rows with lamps per state; "not measured, and not claimed" set very large. The page ends on a racing-green slab with the contact line.

## Signature element: the masses

`script.js`, section 1. A 2D canvas, drawn procedurally, seeded (mulberry32) so the composition is the same on every visit.

- **Modules**: the wall is a sequence of tokens: `S` slabs (wide blocks cut into 1–3 stacked pieces), `B` bars, `G` grilles of fins. Each block has a cached vertical gradient for its face, a dark bevel line, and a top glint.
- **Seams**: between blocks there are gaps. Each gap is drawn as two side walls in perspective, computed from a viewpoint. The viewpoint follows the pointer, so the seams open slightly where you look, and the light inside them follows with lag.
- **Light**: lamps (one wide green ambient, one green lamp, an acid core, a small orange warm lamp) are painted at quarter resolution behind the wall, with additive blending for the glow and source-over for the cores. Light is only visible through the seams and on the floor.
- **Floor**: below the wall, a dark floor with a faint reflection and light spilling out of the seams.
- **Bloom**: the light layer is halved four times (½ to 1/16) and accumulated in one quarter-resolution canvas, then composited once at full size.
- **Cost control**: about 30 fps cap; `IntersectionObserver` pauses it off-screen; `visibilitychange` pauses it in a hidden tab; `ResizeObserver` re-lays it out. An adaptive guard measures the frame cost: above 9 ms it drops resolution to 0.75× and 16 fps; still above 9 ms, it freezes on the current frame.
- **Accessibility**: the canvas is `aria-hidden`, with a sentence in the DOM describing the image for screen readers.

The close uses the same renderer in a second mode: a lower wall, green light only.

## Motion and reduced motion

- Canvas: slow idle drift of the viewpoint and lamp, breathing of the seam light, and pointer response.
- Reveals: sections settle in once (opacity and a 28 px rise), the trajectory bars grow from the left, the assembly plates close up, the evaluation bars fill.
- Gauge: the needle follows the reading position; below 1100 px the gauge is replaced by a 3 px orange progress line at the top of the screen.
- `prefers-reduced-motion: reduce`: the canvas draws one composed frame (fixed time 14 s) and never starts its loop; all reveals are shown in place; transitions are cut to 0.01 ms; smooth scrolling is off.

## Responsive behaviour

Breakpoints at 1099, 999 and 760 px.
- ≤1099: the gauge and the hero readout go; the NOW phones move under the copy.
- ≤999: the presence portrait takes 7 columns with the readouts stacked beside it; the assembly drawing is cropped to the stack with labels listed below; the AI windows stack, each with diagram and text side by side; tables become stacked rows ("Instead of:", "Why:").
- ≤760: one column; hero type re-scaled so "COHERENT" fills the width; the trajectory keeps its scale with every other year label; the chapter index becomes three columns; the pipelines stack vertically; the close canvas shortens to match the content.

## Strategic rationale

The person is a designer who learned to build and now leads a product. A portfolio that looks like a document undersells the "design" half, and one that looks like a concept site undersells the "engineering and governance" half. Instrument tries to be both: an object that is visibly built (procedural canvas, real scales, honest readouts) and visibly designed (scale contrast, colour discipline, composition that changes every section). The green identity is his and is used as surface and light; NOW keeps its own black and lime in clearly bounded blocks, so the founder and the product do not blur. The homepage can be understood by scrolling: thesis, a face and 18 years on a scale, one product, six capabilities with proof, three ways AI runs through the work, a way to reach him.

## Honest weaknesses

- **The hero carries a lot.** On a slow device with software rendering the canvas freezes (measured with SwiftShader at 1440 px: about 9–14 ms per frame, so the guard froze it). The frozen frame is a good composition, but the motion is then gone.
- **Text over light.** A few pixels at seam crossings fall under 4.5:1 (table above). The halo keeps it legible, but it is a known trade-off of putting type in front of a light source.
- **Small type.** Mono readouts and figure numbers are 10–12 px. They pass contrast, but some people will find them small.
- **The case page is long**: about 23,000 px at 1440 and 28,000 px at 390, mostly because the full decision log and status list are shown in full. A reading gauge and chapter index help, but it is a long scroll.
- **Companion colours are unused.** Leather, denim and wine are in the tokens but did not earn a place; the page is green, black and orange. A later pass could use aged brown for the presence section or denim for the trajectory.
- **The NOW share image** is 1200 px wide and is shown up to 1240 px with its edges faded, so it is a little soft on large screens.
- **Inline links** inside paragraphs (for example "trainwith.now", "See what is published and what is not.") are text-height, not 44 px. All other links and buttons are at least 44 × 44 px.
- **Desktop focus on the canvas.** The canvas responds to the pointer only; keyboard users get the idle motion.
- Arrows ↓ ↑ in two diagram labels use a fallback font.
