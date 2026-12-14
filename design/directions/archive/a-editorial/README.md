# Direction A · Editorial (implemented)

The implementation is the site itself. This note records the system so it can be compared with
`../b-systems/README.md`.

## Concept
A publication with one long feature. The home page states a thesis, the case study argues it in
numbered chapters, and every claim sits next to its evidence or its status.

## Typography
- Newsreader (variable, optical size axis) for display, section titles and decks. Italic is used
  for one word of emphasis at a time.
- Geist for text and interface; Geist Mono for labels, figure numbers and dates (uppercase, tracked).
- Fluid scale from `--text-micro` to `--text-h1`; text never below 16px except labels and captions.

## Palette
| Role | Value |
|---|---|
| Paper | `#f4f1ea` |
| Ink | `#17160f` |
| Secondary text | `#625e52` |
| Rule | hairline, warm grey |
| Accent | oxide red `#a8321a`, used for the current page, quotes and one mark per view |
| Focus | blue outline, 2px, lighter on dark grounds |

Dark sections (`.theme-dark`) invert the same roles. The NOW ground (`.theme-now`) is used only
where the product is shown.

## Grid and composition
A 12-column page (82rem maximum) with a 40rem reading measure. Titles sit left, text on the
measure, figures break out to the full width. Sections are separated by ink rules and space,
never by cards or shadows. No gradients, no glass, no decorative motion.

## Case study page
Dark opening with the product image, an executive brief, a sticky chapter rail on wide screens,
fourteen numbered chapters, figures drawn in HTML and CSS (so they stay sharp and readable by
screen readers), real product screenshots, a decision log and a status-labelled current state.

## Responsive behaviour
- 1440: two-column chapter layout with the rail; tables in rows.
- 834: single column with wide figures; the rail becomes a chapter list at the top.
- 390: single column; tables become labelled stacks; diagrams stack vertically; navigation is a
  menu button with 44px targets.

## Motion
Hover and focus states only. `prefers-reduced-motion` removes the remaining transitions.

## Rationale
See `../README.md`.
