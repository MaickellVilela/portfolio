# Direction B · Systems

Static prototype, plain HTML and CSS, no JavaScript beyond one line that collapses the index on small screens. Open `index.html` or `case-study.html` from disk. Product images are read from `../../../../public/work/now/`.

## Concept
The portfolio as a specification sheet. Every section carries a coordinate (`01 / POSITION`), facts sit in tables and key/value blocks, diagrams are flat line art with direct labels, and the page shows its 12-column grid. The argument is: this person designs systems, so the page is a system you can read.

## Typography
- Schibsted Grotesk (variable, 400-900) for everything: display at weight 560, tracking -0.045em, line-height 0.96; body 17px.
- JetBrains Mono (variable) for coordinates, labels, table heads, status tags and figure numbers (12-14px, uppercase, +0.02em).
- Self-hosted woff2, latin and latin-ext only. No external requests.

## Palette
| Role | Hex | Contrast on ground |
|---|---|---|
| Ground | `#f2f3f1` | n/a |
| Ink | `#0d0f0e` | 17.28:1 |
| Secondary grey | `#555a57` | 6.32:1 (5.81:1 on `#e8eae7`) |
| Signal blue (links, state only) | `#1f3fd6` | 6.88:1 (white on blue 7.66:1) |
| Hairline | `#c4c8c5` | 1.52:1, decorative |
| Column rules | `#dcdfdc` | decorative |
| Product panel | `#0b0b0c` | text `#f2f3f1` 17.67:1, grey `#a9aeab` 8.74:1 |

No gradients, shadows, glass, rounded corners or cards.

## Grid
12 columns with a visible hairline rule on each, plus a numbered ruler (01-12) above the content on viewports of 720px and up. Content is placed on named column spans (headline 10 columns; label column 3, body 9). Below 720px the rules collapse to the page edges.

## Composition
Asymmetric: headline across 10 columns, deck across 6, a title block (a bordered key/value table) across 5. A sticky index column (240px) lists the sections on desktop. Dense blocks, separated by full-width ink rules rather than air.

## Responsive behaviour
- 1440: index column plus 12-column main.
- 834: index becomes a collapsed `Index` disclosure; 12 columns remain.
- 390: single column; tables reflow into labelled stacks (the 5-column decision log included); flow diagrams stack with vertical connectors; nav is a 48px-high strip.
- Verified `scrollWidth <= clientWidth` at 390, 834 and 1440 on both pages.
- Motion: none. Only hover and focus states. `prefers-reduced-motion` is respected.

## Strategic rationale
For product leaders, CTOs and founders the proof of systems thinking is a page that behaves like one: legible structure, evidence in tables, status labelled exactly (Published, In validation, Prototype, Planned, Target, Measured). The cool, grotesk-and-mono register also reads as international and technical, which suits a "Product Leadership, Design & AI" positioning more than a literary one.

## Trade-offs versus Direction A (Editorial)
Where B is stronger:
- Scanning. Recruiters and CTOs find facts fast; the index, coordinates and tables do the work.
- Evidence presentation. The decision log, surfaces table and status list are native forms here, not adapted.
- Neutral to the NOW product. Graphite and white leave the product's black-and-lime to carry the colour.
- AI & Product credibility: the look signals technical fluency without decoration.

Where B is weaker:
- Warmth and voice. A's serif and paper carry personality and long-form reading comfort; B is cooler and can feel like documentation.
- Long prose. Grotesk at 17px over 62ch is serviceable but tires sooner than a serif.
- Distinctiveness. The spec-sheet look is a known genre; A is rarer among product portfolios.
- Density has a cost: more rules and mono labels mean more visual noise, and the column rules need to stay faint to keep text calm.
- Mono labels at 12-13px sit below the 16px body floor (they are labels, not body text).

## Prototype limits
Only chapters 03, 06, 12 and 13 are in full (decision log shows 12 of 15 entries); other chapters show number, title and claim. Nav items other than Work and Contact are inert (`aria-disabled`). The footer heading "Get in touch." is a placeholder, not source copy.
