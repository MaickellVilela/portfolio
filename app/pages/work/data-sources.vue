<script setup lang="ts">
import { caseStudies } from '~/data/work'

const study = caseStudies.find((item) => item.slug === 'data-sources')!
const asset = (file: string) => `${useRuntimeConfig().app.baseURL}work/data-sources/${file}`

const chapters = [
  { id: 'complaint', number: '01', title: 'The complaint' },
  { id: 'twice', number: '02', title: 'One source, twice' },
  { id: 'lines', number: '03', title: 'Lines that carry meaning' },
  { id: 'cards', number: '04', title: 'Cards that say what they are' },
  { id: 'layout', number: '05', title: 'A layout that belongs to the model' },
  { id: 'system', number: '06', title: 'One system, one brand' },
  { id: 'lessons', number: '07', title: 'What it shows' },
]
const total = chapters.length

// Where each numbered marker sits on the picture of the current canvas, in percent.
const marks = [
  { n: 1, left: 12, top: 36 },
  { n: 2, left: 45, top: 62 },
  { n: 3, left: 70, top: 86 },
  { n: 4, left: 66, top: 39 },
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

const cards = [
  { file: 'card-table.webp', w: 528, h: 452, name: 'Table', text: 'Every field with its type. The ones a join uses are marked.', alt: 'A table card named Orders listing six fields with their types; customer_id is highlighted.' },
  { file: 'card-join.webp', w: 528, h: 400, name: 'Join', text: 'Its type, which side is left and which is right, and the fields it matches on, editable in place.', alt: 'A join card showing Left: Orders, Right: Customers, and Match on: customer_id equals id.' },
  { file: 'card-output.webp', w: 528, h: 240, name: 'Output', text: 'What leaves the model: the final dataset and its number of columns.', alt: 'A dark output card reading Final dataset, 12 columns.' },
]

const tidyRules = [
  { name: 'Columns by distance', text: 'A card sits in the column that counts its longest path to the output.' },
  { name: 'Joins centred', text: 'Each join is placed between the two cards it combines.' },
  { name: 'Then fit', text: 'After tidying, the view zooms to show the whole model, never past 100%.' },
  { name: 'Undo', text: 'Fifty steps back and forward. A drag counts as one step.' },
]

// The system's own colour tokens, by name and value.
const tokens = [
  { name: 'Brand', hex: '#3B1770', dark: true },
  { name: 'Brand hover', hex: '#4B1E8C', dark: true },
  { name: 'Brand accent', hex: '#6F42A5', dark: true },
  { name: 'Brand tint', hex: '#F1ECFA', dark: false },
  { name: 'Ink', hex: '#25262E', dark: true },
  { name: 'Muted', hex: '#6B6B6B', dark: true },
  { name: 'Border', hex: '#E2E2E2', dark: false },
  { name: 'Surface', hex: '#FFFFFF', dark: false },
]
const system = [
  { name: 'Foundations', text: 'Colour, type and spacing as named tokens, each with its use and its contrast.' },
  { name: 'Components', text: 'Buttons, toggles, field pickers and the join-type icon, documented with every state.' },
  { name: 'In code', text: 'The tokens are the same names the interface is built with, so design and code cannot drift.' },
]

const lessons = [
  {
    title: 'Start where the research says it hurts',
    text: 'The redesign did not begin with a new look. It began with the screen people complained about most, and stayed there until it was solved.',
  },
  {
    title: 'Find the cause before the cure',
    text: 'Each complaint had a cause in the implementation. Knowing it decided what had to change, what could stay, and what the team could build.',
  },
  {
    title: 'Prove it in something that runs',
    text: 'A working prototype let the answer be tried, argued over and corrected with real interactions, before it cost the product anything.',
  },
]

usePageSeo({
  title: 'Data sources: a canvas you can read',
  description:
    'Case study: redesigning the data source canvas for insightsoftware. Joins, fields and keys shown on the canvas, curved connections coloured by side, and a layout saved with the model.',
  path: '/work/data-sources',
  imageAlt: 'A data source canvas: table cards joined by curved lines through three join cards to an output.',
  image: 'og/data-sources.jpg',
  type: 'article',
})
</script>

<template>
  <article class="case">
    <!-- Opening: the redesigned canvas on the product's deep violet -->
    <header
      id="overview"
      data-ruler="Overview"
      class="theme-ds bg-[radial-gradient(90%_80%_at_85%_0%,rgba(197,38,126,0.34),transparent_70%),radial-gradient(70%_70%_at_0%_100%,rgba(70,33,124,0.75),transparent_72%)]"
    >
      <div class="wrap pt-[clamp(2.5rem,2rem+3vw,5rem)] pb-[clamp(2.5rem,2rem+3vw,5rem)]">
        <p class="label">
          <NuxtLink class="text-inherit" to="/work">Work</NuxtLink> <span aria-hidden="true">/</span> Case study
        </p>
        <div class="mt-[clamp(1.75rem,1.25rem+2.5vw,3.5rem)] grid grid-cols-1 items-end gap-x-gutter gap-y-6 lg:grid-cols-12">
          <h1 class="display max-w-[11ch] lg:col-span-6">A canvas you can read</h1>
          <p class="lead max-w-measure lg:col-span-6">{{ study.deck }}</p>
        </div>
        <img
          class="mt-[clamp(2rem,1.5rem+2.5vw,4rem)] block w-full rounded-xl shadow-[0_24px_60px_-28px_rgba(10,10,10,0.6)]"
          :src="asset('canvas.webp')"
          :srcset="`${asset('canvas-1000.webp')} 1000w, ${asset('canvas.webp')} 1800w`"
          sizes="(min-width: 80rem) 76rem, 92vw"
          width="1800"
          height="1056"
          fetchpriority="high"
          alt="The redesigned canvas. Four table cards list their fields. Three join cards show which table is left and right and the fields they match on. Curved lines, blue for the left side and purple for the right, lead to an output card."
        >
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
            <div><dt>Scope</dt><dd>Diagnosis of the current editor, interaction design, working prototype, design system</dd></div>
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
              Took the research finding as the priority, read the current implementation to find
              the cause of each complaint, decided what the canvas had to tell its user, and built
              the answer as a working prototype on the product’s new design system.
            </p>
          </div>
          <div>
            <h3 class="label">What it shows</h3>
            <p class="h3 mt-2.5 font-normal">
              Product judgement on a technical tool: choosing the problem from evidence, tracing it
              to its cause, and proving the answer in something people can use.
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
      <CaseFigure number="1" caption="The current canvas. Two tables, a join and an output, and nothing on screen says how they are joined, or on what.">
        <div class="relative mx-auto max-w-160 overflow-hidden rounded-xl bg-white">
          <img class="block w-full" :src="asset('before.webp')" width="1240" height="930" loading="lazy" alt="The current canvas inside a dashed frame: an Add Join button, two small boxes named orders and order_items, a box named Join and a box named Output, connected by thin grey right-angled lines.">
          <span
            v-for="m in marks"
            :key="m.n"
            class="absolute grid size-8 -translate-1/2 place-items-center rounded-full bg-[#c5267e] text-small font-bold text-white ring-2 ring-white"
            :style="`left:${m.left}%;top:${m.top}%`"
            aria-hidden="true"
          >{{ m.n }}</span>
        </div>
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
      title="One source, twice"
      claim="Two tables and one join, in the current editor and in the redesign. In the first the model is hidden behind the canvas; in the second it is the canvas."
    >
      <div class="grid grid-cols-1 items-start gap-x-gutter gap-y-8 lg:grid-cols-12">
        <figure class="lg:col-span-4">
          <figcaption class="label mb-3">Before</figcaption>
          <img class="block w-full rounded-xl bg-white ring-1 ring-rule" :src="asset('before.webp')" width="1240" height="930" loading="lazy" alt="The current canvas: boxes named orders, order_items, Join and Output joined by grey right-angled lines.">
        </figure>
        <figure class="lg:col-span-8">
          <figcaption class="label mb-3 text-accent">After</figcaption>
          <img class="block w-full rounded-xl ring-1 ring-rule" :src="asset('after.webp')" width="1600" height="768" loading="lazy" alt="The redesigned canvas: cards for Orders and Customers listing their fields, a join card showing left, right and the matching fields, and an output card, connected by a blue and a purple curve.">
        </figure>
      </div>

      <CaseFigure number="2" caption="What changed, action by action. Dragging stayed, and now it does what it looks like it does.">
        <div class="overflow-x-auto" tabindex="0" role="group" aria-label="Before and after, action by action">
          <table class="w-full min-w-136 border-collapse text-left text-small">
            <caption class="sr-only">The current canvas and the redesigned canvas, compared action by action</caption>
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
        problem="Every connector entered a node at the same point, in the same grey, with a right angle wherever the router put one. Two tables feeding a join looked identical."
        answer="Each join card has a left input and a right input. A line is a curve that leaves and arrives level, and takes its colour from the side it feeds: blue for left, purple for right, dark for the output."
      />

      <CaseFigure number="3" caption="The same connection in both editors. On the left, where a line ends tells you nothing. On the right, the end point and the colour name the side of the join.">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="grid place-items-center rounded-xl bg-white p-4">
            <img class="block w-full max-w-96" :src="asset('lines-before.webp')" width="660" height="360" loading="lazy" alt="Two grey right-angled lines from two boxes meeting at a single point on a box named Join.">
          </div>
          <div class="grid place-items-center rounded-xl bg-[#fafafa] p-4">
            <img class="block w-full max-w-64" :src="asset('lines-after.webp')" width="440" height="620" loading="lazy" alt="A blue curve arriving at the input marked Left and a purple curve arriving at the input marked Right on a join card.">
          </div>
        </div>
      </CaseFigure>

      <div class="prose">
        <p>
          The curve follows one rule. It leaves and arrives horizontally, with handles as long as
          half the distance between the cards, and a floor so that close cards still get a visible
          bend. A port always reads as a port, and two lines into the same join separate before
          they reach it.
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
      <CaseFigure number="4" caption="The three cards of the redesigned canvas.">
        <ul class="grid grid-cols-1 gap-x-gutter gap-y-8 rounded-xl bg-[#fafafa] p-[clamp(1rem,0.5rem+2vw,2rem)] md:grid-cols-3">
          <li v-for="card in cards" :key="card.name">
            <img class="mx-auto block w-full max-w-66" :src="asset(card.file)" :width="card.w" :height="card.h" loading="lazy" :alt="card.alt">
            <p class="mt-3 font-display text-title-s text-[#25262e]">{{ card.name }}</p>
            <p class="mt-1 text-small text-[#4a4a4a]">{{ card.text }}</p>
          </li>
        </ul>
      </CaseFigure>

      <div class="mt-figure grid grid-cols-1 items-start gap-x-gutter gap-y-8 border-t border-ink pt-6 md:grid-cols-2">
        <figure>
          <figcaption class="label">A join, before</figcaption>
          <div class="mt-4 grid place-items-center rounded-xl bg-white p-6 ring-1 ring-rule">
            <img class="block w-full max-w-50" :src="asset('legacy-join.webp')" width="400" height="150" loading="lazy" alt="A small box containing an icon and the word Join.">
          </div>
          <p class="mt-4 text-small text-ink-2">
            A box that says Join. Which tables, which type and which fields are in a dialog behind
            it.
          </p>
        </figure>
        <figure>
          <figcaption class="label text-accent">A join, after</figcaption>
          <div class="mt-4 grid place-items-center rounded-xl bg-[#fafafa] p-6 ring-1 ring-rule">
            <img class="block w-full max-w-66" :src="asset('card-join.webp')" width="528" height="400" loading="lazy" alt="A join card showing Left: Orders, Right: Customers, Match on: customer_id equals id, and Add condition.">
          </div>
          <p class="mt-4 text-small text-ink-2">
            The whole join, readable and editable where it sits.
          </p>
        </figure>
      </div>

      <div class="mt-figure grid grid-cols-1 items-center gap-x-gutter gap-y-6 md:grid-cols-12">
        <img class="block w-full max-w-68 rounded-xl ring-1 ring-rule md:col-span-4" :src="asset('join-menu.webp')" width="540" height="430" loading="lazy" alt="A menu on the join card with three join types, each drawn as two overlapping circles: Inner, Left and Full Outer.">
        <div class="prose md:col-span-8">
          <p>
            The join type is a picture of what is kept: two circles, filled where rows survive.
            There is no right join. A left join with a <strong>swap</strong> button covers it, and
            swaps the matching fields with the sides, which removes a choice people had to reason
            about.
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

      <CaseFigure number="5" caption="Nine tables and eight joins after Tidy up, with the cards collapsed to the fields that joins use. The model reads left to right, towards the output.">
        <img class="block w-full rounded-xl" :src="asset('full.webp')" width="1800" height="456" loading="lazy" alt="A long model on the canvas: nine collapsed table cards and eight join cards stepping down from left to right in a cascade that ends at the output card.">
      </CaseFigure>

      <ul class="grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="rule in tidyRules" :key="rule.name" class="border-b border-rule py-4 lg:border-b-0">
          <span class="block font-display text-title-s">{{ rule.name }}</span>
          <span class="mt-1 block text-small text-ink-2">{{ rule.text }}</span>
        </li>
      </ul>

      <div class="prose mt-figure">
        <p>
          The same rule serves the AI agent that sits beside the editor. A person describes the
          dataset they need, the agent proposes the tables and the joins, and what it builds
          arrives on this canvas already laid out, in the same cards a person would have made by
          hand. Reviewing an agent’s source and editing your own are one skill.
        </p>
      </div>
    </CaseChapter>

    <!-- 06 -->
    <CaseChapter
      id="system"
      theme="theme-ds-clay"
      number="06"
      :total="total"
      title="One system, one brand"
      claim="The canvas was built on the design system being created for the product’s new brand, so its decisions pass to the screens that follow."
    >
      <CaseFigure number="6" caption="The colour tokens the canvas is built with. Each has a name, a value and a stated use, and the interface refers to the name.">
        <ul class="grid grid-cols-2 overflow-hidden rounded-xl ring-1 ring-rule sm:grid-cols-4">
          <li
            v-for="token in tokens"
            :key="token.name"
            class="flex aspect-[4/3] flex-col justify-end p-3.5"
            :class="token.dark ? 'text-white' : 'text-[#25262e]'"
            :style="`background:${token.hex}`"
          >
            <span class="text-small font-semibold">{{ token.name }}</span>
            <span class="font-mono text-micro">{{ token.hex }}</span>
          </li>
        </ul>
      </CaseFigure>

      <img class="block w-full rounded-lg ring-1 ring-rule" :src="asset('toolbar.webp')" width="1330" height="86" loading="lazy" alt="The canvas toolbar: Expand and Compact, zoom controls, fit to view, undo and redo, Tidy up, Actions and Save.">

      <ul class="mt-8 grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-3">
        <li v-for="item in system" :key="item.name" class="border-b border-rule py-4 sm:border-b-0">
          <span class="block font-display text-title-s">{{ item.name }}</span>
          <span class="mt-1 block text-small text-ink-2">{{ item.text }}</span>
        </li>
      </ul>
    </CaseChapter>

    <!-- 07 -->
    <CaseChapter
      id="lessons"
      theme="theme-ds-black"
      number="07"
      :total="total"
      title="What it shows"
      claim="Three things this project made plain about leading the redesign of a technical tool."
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
