# Visual directions

Two directions were explored for the same content before the site was built.
Direction A was implemented. Direction B is kept here as a working reference.
The final choice belongs to the owner of the portfolio.

| | A · Editorial (implemented) | B · Systems (alternative) |
|---|---|---|
| Idea | The portfolio as a long-form publication: an argument, read in order | The portfolio as a specification sheet: facts, placed on a visible grid |
| Type | Newsreader (serif display and decks), Geist (text), Geist Mono (labels) | Schibsted Grotesk (everything), JetBrains Mono (labels) |
| Palette | Warm paper `#f4f1ea`, ink `#17160f`, oxide red `#a8321a` as the single accent | Cool off-white `#f2f3f1`, ink `#0d0f0e`, signal blue `#1f3fd6` |
| Grid | 12 columns, unseen; a narrow reading measure with figures breaking out | 12 columns, drawn, with a numbered ruler and a sticky index column |
| Structure | Numbered chapters, hairline rules, pull quotes, a chapter rail | Coordinates (`01 / POSITION`), tables, key/value blocks |
| Where to see it | The site itself (`npm run dev`); notes in `a-editorial/` | Open `b-systems/index.html` and `b-systems/case-study.html` from disk |

## Why A

1. **The case study is an argument, not a data sheet.** Fourteen chapters of reasoning about
   decisions need a reading typeface and a measure built for long text. A is comfortable at that
   length; B starts to read like documentation.
2. **The repositioning is toward judgement.** The site has to move the reader from "designer who
   codes" to "person who decides". An editorial voice carries opinion and trade-offs; a
   specification look pulls attention back toward technical execution, which is the association the
   portfolio is leaving behind.
3. **Distance from the product.** NOW is black, lime and geometric. Warm paper and a serif make the
   personal identity clearly separate, so the case study reads as a product inside a publication.
4. **It is rarer.** Grotesk-and-mono spec sheets are a familiar genre among technical portfolios.

## What B does better, and what was taken from it

B scans faster and presents evidence natively: tables, status labels and the decision log need no
adaptation. Those forms were carried into A: the decision log, the status vocabulary
(published / in validation / prototype / planned / target), the surfaces table and the mono labels.

## When to reconsider

If the main audience turns out to be CTOs and technical founders evaluating a technical product
role, B's register may serve better. Because the site's colours, type and spacing are tokens in
`app/assets/css/main.css`, moving toward B is mostly a change of tokens and type roles, not a rebuild.
