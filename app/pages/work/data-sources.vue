<script setup lang="ts">
import { caseStudies } from '~/data/work'

const study = caseStudies.find((item) => item.slug === 'data-sources')!

const chapters = [
  { id: 'complaint', number: '01', title: 'The complaint' },
  { id: 'twice', number: '02', title: 'One source, drawn twice' },
  { id: 'lines', number: '03', title: 'Lines that carry meaning' },
  { id: 'cards', number: '04', title: 'Cards that say what they are' },
  { id: 'layout', number: '05', title: 'A layout that belongs to the model' },
  { id: 'states', number: '06', title: 'States, and an agent' },
  { id: 'lessons', number: '07', title: 'What it shows' },
]
const total = chapters.length

// Where each numbered marker sits on the drawing of the existing canvas.
const marks = [
  { n: 1, x: 144, y: 96 },
  { n: 2, x: 470, y: 178 },
  { n: 3, x: 1010, y: 300 },
  { n: 4, x: 600, y: 84 },
]
// Each complaint, and the cause I found for it in the implementation.
const findings = [
  {
    said: 'Dragging is the only way in, and it works badly.',
    cause: 'A table reaches the canvas only by being dragged from the side panel, and the canvas ignores where it was dropped: every table goes to the next slot in a fixed column.',
  },
  {
    said: 'The lines are square and inconsistent.',
    cause: 'Right-angled connectors, all entering a node at one shared point, with no label. Every join draws its own line to the output, so a chain of joins reads as parallel joins.',
  },
  {
    said: 'The arrangement is not kept.',
    cause: 'Positions are computed from a formula each time the model changes. Whatever order a person gave the canvas is overwritten by the next edit.',
  },
  {
    said: 'The canvas tells me very little.',
    cause: 'A node is an icon and a name, and a join is a box that says “Join”. Fields, join type and keys sit one or two dialogs away.',
  },
]

const compare = [
  { topic: 'Placing a table', before: 'Dragged in; the drop position is ignored', after: 'Lands where it is dropped' },
  { topic: 'Making a join', before: 'A button adds an empty node, then a dialog asks for both sides', after: 'Drag from one card to another; the join appears between them' },
  { topic: 'Reading a join', before: 'Open the node’s dialog', after: 'Type, sides and matching fields are on the card' },
  { topic: 'Fields', before: 'In a side panel, one table at a time', after: 'On every card, with their types' },
  { topic: 'Lines', before: 'Right angles into one point, one grey', after: 'Curves into a left and a right input, coloured by side' },
  { topic: 'Layout', before: 'Recomputed on every change', after: 'Saved with the source, with a Tidy up' },
]

/* Fig. 4: the two ways of drawing a connection, in one viewBox. */
const curve = (fx: number, fy: number, tx: number, ty: number) => {
  const c = Math.max(48, Math.abs(tx - fx) * 0.5)
  return { d: `M${fx} ${fy}C${fx + c} ${fy} ${tx - c} ${ty} ${tx} ${ty}`, c }
}
const elbow = (sx: number, sy: number, tx: number, ty: number) => {
  const mx = (sx + tx) / 2
  if (Math.abs(ty - sy) < 1) return `M${sx} ${sy}H${tx}`
  const s = ty > sy ? 1 : -1
  return `M${sx} ${sy}H${mx - 5}Q${mx} ${sy} ${mx} ${sy + s * 5}V${ty - s * 5}Q${mx} ${ty} ${mx + 5} ${ty}H${tx}`
}
const oldLines = [elbow(170, 60, 391, 150), elbow(170, 150, 391, 150), elbow(170, 240, 391, 150)]
const newLeft = curve(770, 88, 930, 152)
const newRight = curve(770, 226, 930, 190)

/* Fig. 6: Tidy up. Columns count the steps to the output. */
const tidy = {
  columns: [
    { x: 40, label: '3 steps away' },
    { x: 310, label: '2 steps' },
    { x: 580, label: '1 step' },
    { x: 850, label: 'Output' },
  ],
  boxes: [
    { x: 40, y: 70, h: 64, name: 'Orders', kind: 'table' },
    { x: 40, y: 150, h: 64, name: 'Customers', kind: 'table' },
    { x: 310, y: 110, h: 64, name: 'Orders + Customers', kind: 'join' },
    { x: 310, y: 190, h: 64, name: 'Products', kind: 'table' },
    { x: 580, y: 150, h: 64, name: 'With products', kind: 'join' },
    { x: 850, y: 150, h: 64, name: 'Output', kind: 'output' },
  ],
}
const TW = 210
const tidyWires = [
  { ...curve(40 + TW, 102, 310, 130), colour: '#3B6BB5' },
  { ...curve(40 + TW, 182, 310, 154), colour: '#8B5CF6' },
  { ...curve(310 + TW, 142, 580, 170), colour: '#3B6BB5' },
  { ...curve(310 + TW, 222, 580, 194), colour: '#8B5CF6' },
  { ...curve(580 + TW, 182, 850, 182), colour: '#25262E' },
]
const tidyRules = [
  { name: 'Columns by distance', text: 'A card sits in the column that counts its longest path to the output.' },
  { name: 'Joins centred', text: 'Each join is placed halfway between the two cards it combines.' },
  { name: 'Then fit', text: 'After tidying, the view zooms to show the whole model, never past 100%.' },
  { name: 'Undo', text: 'Fifty steps back and forward. A drag counts as one step, recorded on release.' },
]

const states = [
  {
    name: 'Incomplete',
    tone: 'amber',
    title: 'Orders + Customers',
    badge: '!',
    line: 'Choose the fields to match on',
    text: 'A join without its keys says so on its own header, in amber, from the moment it is created.',
  },
  {
    name: 'Blocked save',
    tone: 'red',
    title: 'With products',
    badge: '!',
    line: 'Right field is missing',
    text: 'Saving with a broken join opens that card, scrolls it into view and marks the field at fault.',
  },
  {
    name: 'Suggested',
    tone: 'violet',
    title: 'Output',
    badge: '',
    line: 'Set as output',
    text: 'While the output is unconnected, a dashed line proposes the last join in the chain. One click accepts it.',
  },
  {
    name: 'Edited by the agent',
    tone: 'mint',
    title: 'Customers',
    badge: 'Updated',
    line: 'region · segment added',
    text: 'When the AI agent changes a card, the card is marked, so a person can see what was done on their behalf.',
  },
]
const stateTone: Record<string, string> = {
  amber: 'border-[#c9780a] bg-[#fff6e8]',
  red: 'border-[#c81e1e] bg-[#fef3f2]',
  violet: 'border-dashed border-[#9a7bd0] bg-[#f8f6fc]',
  mint: 'border-[#3b1770] bg-white shadow-[0_0_0_4px_rgba(102,239,187,0.45)]',
}

const lessons = [
  {
    title: 'Read the code before redrawing the screen',
    text: 'Each complaint had a cause in the implementation. Knowing the cause decided what the redesign had to change, and what it could leave alone.',
  },
  {
    title: 'In a modelling tool, the picture is the data',
    text: 'A line, a colour and a position each state something about the model. Treating them as decoration is how a canvas ends up saying nothing.',
  },
  {
    title: 'Design the hand-off to the agent',
    text: 'An agent can build a source in seconds. The canvas is where a person checks it, so it has to show what was built and what was changed.',
  },
]

usePageSeo({
  title: 'Data sources: a canvas you can read',
  description:
    'Case study: redesigning the data source canvas for insightsoftware. Joins, fields and keys shown on the canvas, curved connections coloured by side, and a layout saved with the model.',
  path: '/work/data-sources',
  imageAlt: 'A data source drawn as cards joined by curved lines: three tables, two joins and an output.',
  image: 'og/data-sources.jpg',
  type: 'article',
})
</script>

<template>
  <article class="case">
    <!-- Opening: the redesigned canvas on the product's deep violet -->
    <header id="overview" data-ruler="Overview" class="theme-ds relative isolate overflow-hidden">
      <div class="absolute -top-[30%] right-[-10%] -z-10 aspect-square w-[70%] rounded-full bg-[#c5267e] opacity-25 blur-[120px]" aria-hidden="true" />
      <div class="absolute bottom-[-40%] left-[-15%] -z-10 aspect-square w-[55%] rounded-full bg-[#46217c] opacity-70 blur-[110px]" aria-hidden="true" />
      <div class="wrap pt-[clamp(2.5rem,2rem+3vw,5rem)] pb-[clamp(2.5rem,2rem+3vw,5rem)]">
        <p class="label">
          <NuxtLink class="text-inherit" to="/work">Work</NuxtLink> <span aria-hidden="true">/</span> Case study
        </p>
        <div class="mt-[clamp(1.75rem,1.25rem+2.5vw,3.5rem)] grid grid-cols-1 items-end gap-x-gutter gap-y-6 lg:grid-cols-12">
          <h1 class="display max-w-[11ch] lg:col-span-6">A canvas you can read</h1>
          <p class="lead max-w-measure lg:col-span-6">{{ study.deck }}</p>
        </div>
        <DsPlate class="mt-[clamp(2rem,1.5rem+2.5vw,4rem)]" title="Source canvas" :tools="['Undo', 'Redo', 'Tidy up', 'Fit', '100%']" tone="after">
          <DsCanvas
            kind="after"
            animate
            label="The redesigned canvas. Three table cards list their fields. Two join cards show their type and matching fields. Curved lines, blue for the left side and purple for the right, lead to an output card."
          />
        </DsPlate>
      </div>
    </header>

    <!-- Brief -->
    <section class="wrap py-[clamp(3rem,2.5rem+3vw,5.5rem)]" aria-labelledby="brief-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <h2 id="brief-title" class="label">Brief</h2>
          <dl class="meta mt-4">
            <div><dt>Role</dt><dd>{{ study.role }}</dd></div>
            <div><dt>Period</dt><dd>{{ study.period }}</dd></div>
            <div><dt>Company</dt><dd>insightsoftware</dd></div>
            <div><dt>Scope</dt><dd>Review of the existing editor, interaction design, working prototype, tokens and documented components</dd></div>
          </dl>
        </div>

        <div class="grid gap-9 lg:col-span-7 lg:col-start-6">
          <div>
            <h3 class="label">The situation</h3>
            <p class="h3 mt-2.5 font-normal">
              In an analytics product, a data source is where tables are joined into the dataset
              every chart reads from. People build it on a canvas. In user research, that canvas
              drew more criticism than any other part of the product.
            </p>
          </div>
          <div>
            <h3 class="label">What I did</h3>
            <p class="h3 mt-2.5 font-normal">
              Read the existing implementation to find the cause of each complaint, redesigned the
              editor around a new canvas, and built it as a working prototype with its own tokens
              and documented components.
            </p>
          </div>
          <div>
            <h3 class="label">What it shows</h3>
            <p class="h3 mt-2.5 font-normal">
              Interaction design for a dense technical tool, argued from how the software works:
              what a line, a card and a position should each tell the person building the model.
            </p>
          </div>
        </div>
      </div>
    </section>

    <div class="theme-ds-clay">
      <CaseChapterRail class="wrap py-section-tight" :chapters="chapters" label="Seven chapters" />
    </div>

    <!-- 01 -->
    <CaseChapter
      id="complaint"
      theme="theme-ds-black"
      number="01"
      :total="total"
      title="The complaint"
      claim="Four things people said about the canvas. Each one had a cause I could point to in the code."
    >
      <CaseFigure number="1" caption="The existing canvas, redrawn. Three tables, two joins and an output, and nothing on screen says which table joins which, how, or on what.">
        <DsPlate title="Source Creation" :tools="['Zoom', 'Fit', 'Lock']" tone="before">
          <DsCanvas
            kind="before"
            :marks="marks"
            label="The existing canvas. Six small boxes that show only a name: Orders, Customers, Products, two boxes labelled Join, and Output. Grey right-angled lines connect them, several entering the same point. Four numbered markers point at the problems listed below."
          />
        </DsPlate>
      </CaseFigure>

      <ol class="mt-figure grid grid-cols-1 border-t border-ink md:grid-cols-2">
        <li
          v-for="(item, i) in findings"
          :key="item.said"
          class="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 border-b border-rule py-5 md:odd:pr-gutter md:even:border-l md:even:pl-gutter"
        >
          <span class="grid size-8 place-items-center rounded-full bg-[#c5267e] text-small font-bold text-white" aria-hidden="true">{{ i + 1 }}</span>
          <div>
            <h3 class="font-display text-title-s">{{ item.said }}</h3>
            <p class="mt-2 text-small text-ink-2">{{ item.cause }}</p>
          </div>
        </li>
      </ol>
    </CaseChapter>

    <!-- 02 -->
    <CaseChapter
      id="twice"
      theme="theme-ds-clay"
      number="02"
      :total="total"
      title="One source, drawn twice"
      claim="The same three tables and two joins. In the first drawing the model is hidden behind the canvas; in the second it is the canvas."
    >
      <div class="grid gap-8">
        <div>
          <p class="label mb-3">Before</p>
          <DsPlate title="Source Creation" :tools="['Zoom', 'Fit', 'Lock']" tone="before">
            <DsCanvas kind="before" label="The existing canvas: six boxes with names only, joined by grey right-angled lines." />
          </DsPlate>
        </div>
        <div>
          <p class="label mb-3 text-accent">After</p>
          <DsPlate title="Source canvas" :tools="['Undo', 'Redo', 'Tidy up', 'Fit', '100%']" tone="after">
            <DsCanvas kind="after" label="The redesigned canvas: table cards listing fields and types, join cards showing type and matching fields, and curved lines coloured by side leading to the output." />
          </DsPlate>
        </div>
      </div>

      <CaseFigure number="2" caption="What changed, action by action. Dragging stayed, and now it does what it looks like it does.">
        <div class="overflow-x-auto" tabindex="0" role="group" aria-label="Before and after, action by action">
          <table class="w-full min-w-136 border-collapse text-left text-small">
            <caption class="sr-only">The existing canvas and the redesigned canvas, compared action by action</caption>
            <thead>
              <tr class="border-b border-ink">
                <th scope="col" class="label py-3 pr-4"><span class="sr-only">Action</span></th>
                <th scope="col" class="label py-3 pr-4">Before</th>
                <th scope="col" class="label py-3 text-accent">After</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in compare" :key="row.topic" class="border-b border-rule align-top">
                <th scope="row" class="py-3.5 pr-4 font-display text-title-s font-semibold">{{ row.topic }}</th>
                <td class="py-3.5 pr-4 text-muted">{{ row.before }}</td>
                <td class="py-3.5 text-ink">{{ row.after }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </CaseFigure>
    </CaseChapter>

    <!-- 03 -->
    <CaseChapter
      id="lines"
      theme="theme-ds-violet"
      number="03"
      :total="total"
      title="Lines that carry meaning"
      claim="A join has a left side and a right side, and the result depends on which is which. The line is the first place to say so."
    >
      <CaseProblem
        problem="Every connector entered a node at the same point, in the same grey, with a right angle wherever the router put one. Two tables feeding a left join looked identical, and crossing lines could not be told apart."
        answer="Each join card has a left input and a right input. A line is a curve that leaves and arrives horizontally, and takes its colour from the side it feeds: blue for left, purple for right, dark for the output."
      />

      <CaseFigure number="3" caption="The same three connections. On the left, where a line ends tells you nothing. On the right, the end point and the colour name the side of the join.">
        <div class="overflow-x-auto rounded-xl bg-white" tabindex="0" role="group" aria-label="Connection lines, before and after">
          <svg class="block w-full min-w-160" viewBox="0 0 1200 300" role="img" aria-label="Left: three boxes connected to one box by grey right-angled lines that all end at one point. Right: two cards connected to a join card by curves, a blue one into the input marked Left and a purple one into the input marked Right, with dashed guides showing each curve leaving and arriving horizontally." font-family="ui-sans-serif, system-ui, sans-serif">
            <path d="M600 20V280" stroke="#e2e2e2" />
            <text x="40" y="38" font-size="13" font-weight="600" fill="#6b6b6b" letter-spacing="1.2">BEFORE</text>
            <text x="640" y="38" font-size="13" font-weight="600" fill="#a81f6b" letter-spacing="1.2">AFTER</text>

            <g fill="none" stroke="#999" stroke-width="1.25">
              <path v-for="(d, i) in oldLines" :key="i" :d="d" />
            </g>
            <path d="M391 144l11 6l-11 6z" fill="#999" />
            <g v-for="(y, i) in [38, 128, 218]" :key="y">
              <rect x="40" :y="y" width="130" height="44" rx="4" fill="#e8f4fc" stroke="#b8c5d5" />
              <text x="56" :y="y + 27" font-size="14" fill="#001737">{{ ['Orders', 'Customers', 'Products'][i] }}</text>
            </g>
            <rect x="402" y="128" width="140" height="44" rx="4" fill="#fafafa" stroke="#b8c5d5" />
            <text x="422" y="155" font-size="14" fill="#001737">Join</text>
            <circle cx="400" cy="150" r="16" fill="none" stroke="#c5267e" stroke-width="2" stroke-dasharray="4 3" />
            <text x="400" y="204" font-size="13.5" fill="#a81f6b" text-anchor="middle">one point for every line</text>

            <g stroke-dasharray="3 4" stroke="#b9a9d9" stroke-width="1.25">
              <path :d="`M770 88h${newLeft.c}M930 152h${-newLeft.c}`" />
              <path :d="`M770 226h${newRight.c}M930 190h${-newRight.c}`" />
            </g>
            <path :d="newLeft.d" fill="none" stroke="#3b6bb5" stroke-width="3" />
            <path :d="newRight.d" fill="none" stroke="#8b5cf6" stroke-width="3" />
            <g v-for="(y, i) in [62, 200]" :key="y">
              <rect x="640" :y="y" width="130" height="52" rx="8" fill="#fff" stroke="#d8d8d8" />
              <text x="656" :y="y + 31" font-size="14.5" font-weight="600" fill="#25262e">{{ ['Orders', 'Customers'][i] }}</text>
              <circle cx="770" :cy="y + 26" r="6" fill="#6b6b6b" stroke="#fff" stroke-width="2" />
            </g>
            <rect x="930" y="92" width="230" height="124" rx="8" fill="#fff" stroke="#c9b8ec" />
            <path d="M930 130V100a8 8 0 0 1 8-8h214a8 8 0 0 1 8 8v30z" fill="#f5f1fc" />
            <text x="948" y="117" font-size="14.5" font-weight="600" fill="#25262e">Left join</text>
            <text x="950" y="157" font-size="13.5" fill="#3b6bb5" font-weight="600">Left</text>
            <text x="990" y="157" font-size="13.5" fill="#25262e">Orders</text>
            <text x="950" y="195" font-size="13.5" fill="#7c4fe0" font-weight="600">Right</text>
            <text x="996" y="195" font-size="13.5" fill="#25262e">Customers</text>
            <circle cx="930" cy="152" r="6.5" fill="#3b6bb5" stroke="#fff" stroke-width="2" />
            <circle cx="930" cy="190" r="6.5" fill="#8b5cf6" stroke="#fff" stroke-width="2" />
            <text x="850" y="278" font-size="13.5" fill="#6b6b6b" text-anchor="middle">each curve leaves and arrives level, by half the gap</text>
          </svg>
        </div>
      </CaseFigure>

      <div class="prose">
        <p>
          The curve follows one rule. Its two handles are horizontal and as long as half the
          distance between the cards, with a floor so that close cards still get a visible bend.
          Lines never arrive at an angle, so a port always reads as a port, and two lines into the
          same join separate before they reach it.
        </p>
        <p>
          There is no right join. A left join with a <strong>Swap left and right</strong> button
          covers it, and swaps the matching fields with the sides, which removes a choice people
          had to reason about.
        </p>
      </div>
    </CaseChapter>

    <!-- 04 -->
    <CaseChapter
      id="cards"
      theme="theme-ds-clay"
      number="04"
      :total="total"
      title="Cards that say what they are"
      claim="Three kinds of card, and each shows the part of the model it is responsible for."
    >
      <CaseFigure number="4" caption="A table lists its fields and marks the ones a join uses. A join states its type and its keys. The output states what leaves.">
        <div class="grid grid-cols-1 gap-6 rounded-xl bg-[#fafafa] bg-[radial-gradient(#d8d8d8_1px,transparent_1px)] bg-size-[24px_24px] p-[clamp(1rem,0.5rem+2vw,2rem)] text-[#25262e] md:grid-cols-3">
          <!-- Table -->
          <div class="self-start rounded-lg border border-[#d8d8d8] bg-white shadow-sm">
            <div class="flex items-center justify-between rounded-t-lg border-b border-[#e2e2e2] bg-[#f7f9fc] px-3 py-2">
              <span class="text-[0.8125rem] font-semibold">Orders</span>
              <span class="text-[0.6875rem] text-[#6b6b6b]">5 fields</span>
            </div>
            <ul class="p-1.5 text-[0.75rem]">
              <li v-for="f in [['order_id', 'INT', 0], ['customer_id', 'INT', 1], ['product_id', 'INT', 1], ['ordered_at', 'DATE', 0], ['amount', 'DECIMAL', 0]]" :key="String(f[0])" class="flex items-center justify-between rounded px-2 py-1" :class="f[2] ? 'bg-[#f1ecfa] font-semibold text-[#3b1770]' : ''">
                <span class="flex items-center gap-2"><span class="size-1.5 rounded-full" :class="f[2] ? 'bg-[#3b1770]' : 'bg-[#9a9a9a]'" />{{ f[0] }}</span>
                <span class="text-[0.6563rem] font-normal" :class="f[2] ? 'text-[#6f42a5]' : 'text-[#6b6b6b]'">{{ f[1] }}</span>
              </li>
            </ul>
          </div>
          <!-- Join -->
          <div class="self-start rounded-lg border border-[#c9b8ec] bg-white shadow-sm">
            <div class="flex items-center justify-between rounded-t-lg bg-[#f5f1fc] px-3 py-2">
              <span class="text-[0.8125rem] font-semibold">Orders + Customers</span>
              <svg class="h-4 w-7" viewBox="-9 -9 28 18" aria-hidden="true"><circle r="8" fill="#3b1770" /><circle cx="10" r="8" fill="none" stroke="#3b1770" stroke-width="1.3" /></svg>
            </div>
            <dl class="grid grid-cols-[3rem_1fr] gap-y-1.5 px-3 py-2.5 text-[0.75rem]">
              <dt class="font-semibold text-[#3b6bb5]">Left</dt><dd>Orders</dd>
              <dt class="font-semibold text-[#7c4fe0]">Right</dt><dd>Customers</dd>
            </dl>
            <div class="border-t border-[#e2e2e2] px-3 py-2.5">
              <p class="text-[0.6875rem] text-[#6b6b6b]">Left join · match on</p>
              <p class="mt-1.5 rounded border border-[#e2e2e2] bg-[#f8f6fc] px-2 py-1 text-center text-[0.6875rem] font-semibold text-[#3b1770]">customer_id = customer_id</p>
              <p class="mt-2 text-[0.6875rem] text-[#6f42a5]">+ Add condition</p>
            </div>
          </div>
          <!-- Output -->
          <div class="self-start rounded-lg border border-[#25262e] bg-white shadow-sm">
            <div class="rounded-t-lg bg-[#25262e] px-3 py-2 text-[0.8125rem] font-semibold text-white">Output</div>
            <div class="flex items-center justify-between px-3 py-3 text-[0.75rem]">
              <span>Final dataset</span><span class="text-[0.6875rem] text-[#6b6b6b]">13 columns</span>
            </div>
            <p class="border-t border-[#e2e2e2] px-3 py-2 text-[0.6875rem] text-[#6b6b6b]">Preview · Global filters</p>
          </div>
        </div>
      </CaseFigure>

      <div class="grid grid-cols-1 gap-x-gutter gap-y-8 border-t border-ink pt-6 md:grid-cols-2">
        <div>
          <p class="label">To read a join’s keys, before</p>
          <ol class="mt-4 flex flex-wrap items-center gap-2 text-small">
            <li class="rounded-full border border-rule px-3 py-1">Find the box that says Join</li>
            <li aria-hidden="true" class="text-muted">→</li>
            <li class="rounded-full border border-rule px-3 py-1">Click it</li>
            <li aria-hidden="true" class="text-muted">→</li>
            <li class="rounded-full border border-rule px-3 py-1">Read the dialog</li>
            <li aria-hidden="true" class="text-muted">→</li>
            <li class="rounded-full border border-rule px-3 py-1">Close it</li>
          </ol>
        </div>
        <div>
          <p class="label text-accent">After</p>
          <ol class="mt-4 flex flex-wrap items-center gap-2 text-small">
            <li class="rounded-full bg-accent px-3 py-1 font-semibold text-paper">Look at the card</li>
          </ol>
          <p class="mt-4 text-small text-ink-2">
            Collapsed, a table card keeps only the fields that joins and filters use, so a large
            model still shows how it holds together.
          </p>
        </div>
      </div>
    </CaseChapter>

    <!-- 05 -->
    <CaseChapter
      id="layout"
      theme="theme-ds"
      number="05"
      :total="total"
      title="A layout that belongs to the model"
      claim="How someone arranges a model is how they understand it. The arrangement is saved with the source, and there is one button for when it gets messy."
    >
      <CaseProblem
        problem="Positions came from a formula that ran again on every edit. People could drag a node, and the next change put it back. Nobody could lay a model out once and find it that way tomorrow."
        answer="Position, width and collapsed state are part of each card and are saved with the source. Tidy up arranges the whole model by a rule a person can predict."
      />

      <CaseFigure number="5" caption="Tidy up reads the model from the output backwards. The columns are the number of steps a card is from the final dataset.">
        <div class="overflow-x-auto rounded-xl bg-white" tabindex="0" role="group" aria-label="How Tidy up arranges a model">
          <svg class="block w-full min-w-160" viewBox="0 0 1100 290" role="img" aria-label="Six cards arranged in four columns from left to right: tables three steps from the output, a join and a table two steps away, a join one step away, and the output. Each join sits level with the midpoint of the two cards it combines." font-family="ui-sans-serif, system-ui, sans-serif">
            <g v-for="(col, i) in tidy.columns" :key="col.label">
              <rect :x="col.x - 14" y="16" :width="TW + 28" height="258" rx="10" :fill="i % 2 ? '#f8f6fc' : '#f1ecfa'" />
              <text :x="col.x" y="42" font-size="11.5" font-weight="600" fill="#6f42a5" letter-spacing="0.8">{{ col.label.toUpperCase() }}</text>
            </g>
            <g fill="none" stroke-width="2.25">
              <path v-for="(w, i) in tidyWires" :key="i" :d="w.d" :stroke="w.colour" />
            </g>
            <g v-for="box in tidy.boxes" :key="box.name">
              <rect :x="box.x" :y="box.y" :width="TW" :height="box.h" rx="8" fill="#fff" :stroke="box.kind === 'join' ? '#c9b8ec' : box.kind === 'output' ? '#25262e' : '#d8d8d8'" stroke-width="1.25" />
              <path :d="`M${box.x} ${box.y + 30}V${box.y + 8}a8 8 0 0 1 8-8H${box.x + TW - 8}a8 8 0 0 1 8 8v22z`" :fill="box.kind === 'join' ? '#f5f1fc' : box.kind === 'output' ? '#25262e' : '#f7f9fc'" />
              <text :x="box.x + 14" :y="box.y + 20" font-size="12.5" font-weight="600" :fill="box.kind === 'output' ? '#fff' : '#25262e'">{{ box.name }}</text>
              <rect :x="box.x + 14" :y="box.y + 42" :width="box.kind === 'output' ? 96 : 130" height="6" rx="3" fill="#e2e2e2" />
            </g>
          </svg>
        </div>
      </CaseFigure>

      <ul class="grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="rule in tidyRules" :key="rule.name" class="border-b border-rule py-4 lg:border-b-0">
          <span class="block font-display text-title-s">{{ rule.name }}</span>
          <span class="mt-1 block text-small text-ink-2">{{ rule.text }}</span>
        </li>
      </ul>
    </CaseChapter>

    <!-- 06 -->
    <CaseChapter
      id="states"
      theme="theme-ds-clay"
      number="06"
      :total="total"
      title="States, and an agent"
      claim="A canvas is also where things go wrong, and where an AI agent hands its work to a person. Both needed a visible state."
    >
      <CaseFigure number="6" caption="Four states a card can be in. Each one is a colour, a mark and a sentence, on the card it concerns.">
        <ul class="grid grid-cols-1 gap-x-gutter gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          <li v-for="state in states" :key="state.name">
            <div class="rounded-lg border-[1.5px] p-3 text-[#25262e]" :class="stateTone[state.tone]">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[0.8125rem] font-semibold">{{ state.title }}</span>
                <span
                  v-if="state.badge"
                  class="rounded-full px-1.5 text-[0.6875rem] leading-5 font-bold"
                  :class="state.tone === 'mint' ? 'bg-[#66efbb] text-[#0a3d2a]' : state.tone === 'red' ? 'bg-[#c81e1e] text-white' : 'bg-[#c9780a] text-white'"
                >{{ state.badge }}</span>
              </div>
              <p
                class="mt-2.5 text-[0.75rem]"
                :class="state.tone === 'violet' ? 'inline-block rounded-full bg-[#3b1770] px-2.5 py-0.5 font-semibold text-white' : state.tone === 'red' ? 'text-[#b42318]' : state.tone === 'amber' ? 'text-[#8a5200]' : 'text-[#3b1770]'"
              >{{ state.line }}</p>
            </div>
            <h3 class="mt-4 font-display text-title-s">{{ state.name }}</h3>
            <p class="mt-1.5 text-small text-ink-2">{{ state.text }}</p>
          </li>
        </ul>
      </CaseFigure>

      <div class="prose">
        <p>
          The redesign puts an AI agent beside the editor. A person describes the dataset they
          need, and the agent proposes the connection, the tables and the joins. What it builds
          arrives on the same canvas, already laid out by the same Tidy up rule, in the same cards
          a person would have made by hand. Reviewing an agent’s source and editing your own are
          one skill, learned once.
        </p>
      </div>
    </CaseChapter>

    <!-- 07 -->
    <CaseChapter
      id="lessons"
      theme="theme-ds-black"
      number="07"
      :total="total"
      title="What it shows"
      claim="Three things this project made plain about designing a tool for technical work."
    >
      <ol class="grid gap-x-gutter gap-y-8 border-t border-rule pt-8 md:grid-cols-3">
        <li v-for="(lesson, i) in lessons" :key="lesson.title">
          <p class="font-mono text-micro text-accent">{{ String(i + 1).padStart(2, '0') }}</p>
          <h3 class="mt-2 font-display text-title-s">{{ lesson.title }}</h3>
          <p class="mt-2 text-small text-ink-2">{{ lesson.text }}</p>
        </li>
      </ol>
    </CaseChapter>

    <CaseNext after="data-sources" />
  </article>
</template>
