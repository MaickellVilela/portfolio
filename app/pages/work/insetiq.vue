<script setup lang="ts">
import { caseStudies } from '~/data/work'

const study = caseStudies.find((item) => item.slug === 'insetiq')!
const asset = (file: string) => `${useRuntimeConfig().app.baseURL}work/insetiq/${file}`

const chapters = [
  { id: 'context', number: '01', title: 'The brief' },
  { id: 'method', number: '02', title: 'Direction and tools' },
  { id: 'language', number: '03', title: 'A language of blocks' },
  { id: 'materials', number: '04', title: 'Materials' },
  { id: 'mark', number: '05', title: 'The mark, formalised' },
  { id: 'in-use', number: '06', title: 'The mark in use' },
  { id: 'interface', number: '07', title: 'The product interface' },
  { id: 'lessons', number: '08', title: 'What it shows' },
]
const total = chapters.length

// What stayed with the person, whatever the tool.
const direction = ['The idea: one block, one certificate', 'Palette, light and material', 'The pace of every animation', 'What gets cut']

// Each row: what was made, how, and with what.
const making = [
  {
    name: '3D scenes and animation',
    how: 'By hand',
    text: 'Modelled, lit and animated in a 3D tool, piece by piece. The hero is a live scene; the three chapters of the story are loops.',
    image: 'hub-poster.webp',
    alt: 'A cube made of small blue, orange and glass blocks on an isometric floor.',
  },
  {
    name: 'Materials and stills',
    how: 'Generated, then chosen',
    text: 'Glass, liquid and tile surfaces came from image models, written to the look the scenes had already set, and kept only when they matched it.',
    image: 'check.webp',
    alt: 'A frosted glass disc with a check mark pressed into it.',
  },
  {
    name: 'The brand in the world',
    how: 'Generated on the real mark',
    text: 'Paper, fabric and screen applications were produced with image models to test the mark where a photo shoot was not an option.',
    image: 'mock-jacket.webp',
    alt: 'The insetIQ mark embroidered on the sleeve of a ground crew jacket.',
  },
  {
    name: 'Interface and code',
    how: 'Written with AI coding assistants',
    text: 'Inside rules I set first: one table layer, one set of tokens, small steps. The assistants wrote; the rules decided what was acceptable.',
    image: 'app-contracts-1000.webp',
    alt: 'A contracts table in the insetIQ application.',
  },
]

const scenes = [
  {
    step: 'Producer',
    verb: 'Issued',
    text: 'Fuel produced becomes a certificate: one sealed unit that records what it is worth and where it came from.',
    file: 'producer',
    zoom: 1.5,
    label: 'A glass cube turning, with blue and orange blocks held inside it.',
  },
  {
    step: 'insetIQ hub',
    verb: 'Held and transferred',
    text: 'The registry keeps every unit in custody. Many small blocks assemble into one body and move as one.',
    file: 'hub',
    zoom: 1.35,
    label: 'Many small blocks rising and settling into a single large cube.',
  },
  {
    step: 'Buyer',
    verb: 'Retired',
    text: 'A buyer claims a reduction. The unit drops into its container and stays there, on the record.',
    file: 'buyer',
    zoom: 1.2,
    label: 'A blue block and an orange block settling into two glass containers.',
  },
]

const palette = [
  { share: '60%', role: 'Blues lead', colours: ['#0265b5', '#2e8fdd', '#73bcf8'] },
  { share: '30%', role: 'Warm tones accent', colours: ['#f97316', '#ffa62a', '#fcd34d', '#fde68a'] },
  { share: '10%', role: 'Greys support', colours: ['#404040', '#505050', '#747474', '#b3b3b3', '#e2e2e2'] },
]

const sizes = [
  { variant: 'horizontal' as const, name: 'Horizontal', min: '94 px wide', use: 'The standard signature', width: 'w-44' },
  { variant: 'vertical' as const, name: 'Vertical', min: '63 px wide', use: 'Square and narrow formats', width: 'w-24' },
  { variant: 'symbol' as const, name: 'Symbol', min: '16 px', use: 'Icons and favicons', width: 'w-14' },
]

const mockups = [
  { file: 'mock-envelope.webp', alt: 'The horizontal insetIQ logo embossed on an envelope, beside printed statements.', note: 'Horizontal, on paper' },
  { file: 'mock-jacket.webp', alt: 'The vertical insetIQ logo embroidered on the sleeve of a ground crew jacket, an aircraft behind.', note: 'Vertical, on fabric' },
  { file: 'mock-dock.webp', alt: 'The insetIQ symbol as an app icon in a desktop dock.', note: 'Symbol, as an icon' },
  { file: 'mock-lanyards.webp', alt: 'The single-colour insetIQ logo printed along dark blue lanyards.', note: 'Stencil, one colour' },
]

// Three reasons a cell can have nothing in it, and what each one is to the data.
const values = [
  { glyph: '0', name: 'Zero', field: 'Feedstock cultivation emission', truth: 'Measured, and the result is zero', loose: '0.0000' },
  { glyph: '–', name: 'Missing', field: 'Mass', truth: 'Expected, and not provided yet', loose: '' },
  { glyph: 'N/A', name: 'Not applicable', field: 'Third party contribution', truth: 'Makes no sense for this record', loose: '' },
]

const screens = [
  { file: 'app-contracts', alt: 'A contracts list with buyer, status and a fulfilment bar on each row.' },
  { file: 'app-split', alt: 'A list of counterparties with the selected record previewed on the right.' },
  { file: 'app-detail', alt: 'A proof-of-sustainability record: fuel, feedstock, documents and a timeline of events.' },
  { file: 'app-flow', alt: 'The batches screen: shortcuts to blend, transfer and view, above recent batches.' },
]

const kit = [
  { name: 'Source', text: 'The table component, its cell renderers and its theme' },
  { name: 'Documents', text: 'Setup, cells, styles and configuration, each on one page' },
  { name: 'Examples', text: 'A minimal list page that works as written' },
  { name: 'A prompt', text: 'Instructions an AI assistant follows to migrate an existing table' },
]

const lessons = [
  {
    title: 'Direction is the part that does not scale.',
    text: 'The tools made options cheap. Deciding what the brand is, and which of a hundred results belongs to it, stayed a person’s job, and it is the job.',
  },
  {
    title: 'Build by hand where the idea lives.',
    text: 'The scenes that carry the meaning were modelled and animated by hand, so the same block behaves the same way in every one of them. Generation filled in around that, to a standard already set.',
  },
  {
    title: 'Hand over rules, not only files.',
    text: 'A guideline for the mark and a kit for the tables do the same thing: they let other people, and other tools, continue the work without asking.',
  },
]

useHead({
  link: [{ rel: 'preload', as: 'image', href: asset('hub-poster.webp'), fetchpriority: 'high' }],
})

usePageSeo({
  title: 'insetIQ: a brand, a 3D language and a product interface',
  description:
    'Case study: art direction for insetIQ, a World Energy spin-off. A 3D visual language built by hand, brand guidelines and an application interface, made with a mix of AI tools.',
  path: '/work/insetiq',
  imageAlt: 'The insetIQ landing page: a headline over glass blocks on an isometric floor.',
  image: 'og/insetiq.jpg',
  type: 'article',
})
</script>

<template>
  <article class="case">
    <!-- Opening: insetIQ's own ground, with its floor running under the whole plate -->
    <header id="overview" data-ruler="Overview" class="theme-iq relative isolate overflow-hidden">
      <IqIsoGrid class="-z-10 text-[#5d74c9]" />
      <div class="wrap grid grid-cols-1 items-center gap-x-gutter pt-[clamp(2.5rem,2rem+3vw,5rem)] pb-[clamp(2rem,1.5rem+3vw,4.5rem)] lg:grid-cols-12">
        <div class="lg:col-span-6">
          <p class="label">
            <NuxtLink class="text-inherit" to="/work">Work</NuxtLink> <span aria-hidden="true">/</span> Case study
          </p>
          <IqLogo class="mt-[clamp(2rem,1.5rem+2.5vw,4rem)] w-[min(60%,15rem)]" />
          <h1 class="display mt-8 max-w-[13ch]">A registry you can picture</h1>
          <p class="lead mt-7 max-w-measure">{{ study.deck }}</p>
        </div>
        <div class="mt-8 lg:col-span-6 lg:mt-0">
          <IqLoopVideo
            class="lg:-mr-[8%] lg:scale-[1.15]"
            :zoom="1.25"
            :src="asset('hub.mp4')"
            :poster="asset('hub-poster.webp')"
            label="Many small blue, orange and glass blocks rising and settling into a single cube."
          />
        </div>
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
            <div><dt>Client</dt><dd>World Energy, for its spin-off insetIQ</dd></div>
            <div><dt>Scope</dt><dd>Art direction, 3D and motion, landing page, brand guidelines, application interface</dd></div>
            <div>
              <dt>Live</dt>
              <dd><a href="https://insetiq.com" rel="noopener">insetiq.com</a></dd>
            </div>
          </dl>
        </div>

        <div class="grid gap-9 lg:col-span-7 lg:col-start-6">
          <div>
            <h3 class="label">The situation</h3>
            <p class="h3 mt-2.5 font-normal">
              insetIQ is a registry where certificates for sustainable aviation fuel are issued,
              transferred and retired. All of it is paperwork and ledgers. Nothing in it can be
              photographed.
            </p>
          </div>
          <div>
            <h3 class="label">What I did</h3>
            <p class="h3 mt-2.5 font-normal">
              Gave it something to look at. I set the art direction, built the 3D scenes and their
              animation by hand, designed the landing page, wrote the brand down as guidelines, and
              designed the application’s interface as a working prototype.
            </p>
          </div>
          <div>
            <h3 class="label">What it shows</h3>
            <p class="h3 mt-2.5 font-normal">
              Art direction held by one person while the execution runs through many tools: 3D
              made by hand, images from generative models, code from AI assistants, all answering
              to the same idea.
            </p>
          </div>
        </div>
      </div>
    </section>

    <div class="theme-iq-deep print:hidden">
      <CaseChapterRail class="wrap py-section-tight" :chapters="chapters" label="Eight chapters" />
    </div>

    <!-- 01 -->
    <CaseChapter
      id="context"
      theme="theme-iq-white"
      number="01"
      :total="total"
      title="The brief"
      claim="A new company, an abstract product, and a market that buys on trust. The first job was to be understood at a glance."
    >
      <div class="prose">
        <p>
          World Energy produces sustainable aviation fuel. insetIQ came out of it as a company of
          its own: a network where producers and buyers exchange certificates that stand for
          verified emission reductions. The audience is sustainability and procurement teams, who
          need to believe a claim before they read how it works.
        </p>
      </div>
      <CaseFigure number="1" caption="The landing page as it runs today. The hero is a live 3D scene that answers the pointer.">
        <IqBrowserFrame address="insetiq.com">
          <img
            class="block w-full"
            :src="asset('site-hero.webp')"
            :srcset="`${asset('site-hero-1200.webp')} 1200w, ${asset('site-hero.webp')} 2400w`"
            sizes="(min-width: 64rem) 60rem, 92vw"
            width="2400"
            height="1350"
            loading="lazy"
            alt="The insetIQ home page: the headline “The trusted network for verified sustainability exchanges” beside glass blocks in blue and orange on an isometric floor."
          >
        </IqBrowserFrame>
      </CaseFigure>
    </CaseChapter>

    <!-- 02 -->
    <CaseChapter
      id="method"
      theme="theme-iq-deep"
      number="02"
      :total="total"
      title="Direction and tools"
      claim="One person directing, many tools executing. The direction is what makes the results look like one brand."
    >
      <div class="grid grid-cols-1 gap-x-gutter gap-y-8 lg:grid-cols-9">
        <div class="lg:col-span-3">
          <p class="label">Stayed with me</p>
          <ul class="mt-4 border-t border-rule">
            <li v-for="item in direction" :key="item" class="border-b border-rule py-3.5 font-display text-title-s">{{ item }}</li>
          </ul>
        </div>
        <ol class="grid gap-3 lg:col-span-6">
          <li
            v-for="item in making"
            :key="item.name"
            class="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-5 rounded-lg bg-paper-2 p-3 sm:grid-cols-[8rem_minmax(0,1fr)]"
          >
            <img class="aspect-square w-full rounded-md object-cover" :src="asset(item.image)" width="256" height="256" loading="lazy" :alt="item.alt">
            <div>
              <p class="font-mono text-micro uppercase tracking-[0.06em] text-accent">{{ item.how }}</p>
              <h3 class="mt-1 font-display text-title-s">{{ item.name }}</h3>
              <p class="mt-1.5 text-small text-ink-2">{{ item.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </CaseChapter>

    <!-- 03 -->
    <CaseChapter
      id="language"
      theme="theme-iq"
      number="03"
      :total="total"
      title="A language of blocks"
      claim="One block is one certificate. Everything the product does is something that happens to a block."
    >
      <CaseProblem
        class="mb-10"
        problem="A certificate for an emission reduction has no physical form. There is nothing to photograph, and a diagram of arrows explains it only to people who already know the market."
        answer="Give the certificate a body. One block is one unit, and issuing, holding, transferring and retiring become things you can watch happen to it."
      />
      <div class="prose">
        <p>
          The whole visual language follows from that sentence. Blue and orange are the two sides
          of an exchange. Glass is custody: you can see what is held, and it cannot leave
          unnoticed. The isometric floor is the ledger, the same grid under every scene.
        </p>
      </div>
      <CaseFigure number="2" caption="The life of a certificate in three loops, each built and animated by hand.">
        <ol class="relative grid grid-cols-1 gap-y-10 md:grid-cols-3 md:gap-x-4">
          <li v-for="(scene, i) in scenes" :key="scene.file">
            <IqLoopVideo :src="asset(`${scene.file}.mp4`)" :poster="asset(`${scene.file}-poster.webp`)" :label="scene.label" :zoom="scene.zoom" ratio="1 / 1" />
            <div class="mt-2 border-t border-ink pt-3">
              <p class="flex items-baseline justify-between font-mono text-micro uppercase tracking-[0.06em] text-muted">
                <span>{{ String(i + 1).padStart(2, '0') }} · {{ scene.step }}</span>
                <span v-if="i < scenes.length - 1" class="hidden md:inline" aria-hidden="true">→</span>
              </p>
              <h3 class="mt-1.5 font-display text-title-s">{{ scene.verb }}</h3>
              <p class="mt-1.5 text-small text-ink-2">{{ scene.text }}</p>
            </div>
          </li>
        </ol>
      </CaseFigure>
    </CaseChapter>

    <!-- 04 -->
    <CaseChapter
      id="materials"
      theme="theme-iq-white"
      number="04"
      :total="total"
      title="Materials"
      claim="Even the numbers are objects. Each figure on the page sits on a material from the same world."
    >
      <CaseFigure number="3" caption="The results grid on the landing page, one material per figure. The blocks and tiles were built in 3D; the glass disc and the liquid were generated to match them.">
        <img class="block w-full rounded-xl" :src="asset('site-stats.webp')" width="2560" height="1208" loading="lazy" alt="Six tiles with figures such as “5,000 certificates issued”, each over a different 3D material.">
      </CaseFigure>

      <CaseFigure number="4" caption="Studies for a second material, fluid glass, for the next round of the brand.">
        <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
          <img
            v-for="n in 4"
            :key="n"
            class="aspect-[3/4] w-full rounded-xl object-cover"
            :class="n % 2 ? 'object-right' : 'object-center'"
            :src="asset(`fluid-${n}.webp`)"
            width="1600"
            height="900"
            loading="lazy"
            alt="A ribbon of clear, iridescent glass crossing a pale ground."
          >
        </div>
      </CaseFigure>
    </CaseChapter>

    <!-- 05 -->
    <CaseChapter
      id="mark"
      theme="theme-iq-white"
      number="05"
      :total="total"
      title="The mark, formalised"
      claim="A logo becomes a brand when someone else can apply it without asking. That takes rules."
    >
      <CaseProblem
        problem="A logo file answers none of the questions that come up in use: how small it can go, how much room it needs, which version belongs on a dark ground or in one colour."
        answer="Fourteen pages that answer them once: construction, clear space, four versions, minimum sizes and how much of each colour a layout should carry."
      />
      <CaseFigure number="5" caption="Construction and clear space. Everything is measured in X, half the height of the symbol.">
        <div class="rounded-xl bg-white p-[clamp(1rem,0.5rem+3vw,3rem)] ring-1 ring-rule">
          <svg class="block w-full" viewBox="-48 -48 308 160" role="img" aria-label="The insetIQ logo on its construction grid, with one X of clear space on every side." focusable="false">
            <g stroke="#73bcf8" stroke-opacity="0.35" stroke-width="0.4">
              <path v-for="n in 20" :key="`v${n}`" :d="`M${-48 + n * 16} -48V112`" />
              <path v-for="n in 9" :key="`h${n}`" :d="`M-48 ${-48 + n * 16}H260`" />
            </g>
            <g fill="#73bcf8" fill-opacity="0.3" stroke="#2e8fdd" stroke-width="0.5">
              <rect x="16" y="-32" width="32" height="32" />
              <rect x="16" y="64" width="32" height="32" />
              <rect x="-32" y="16" width="32" height="32" />
              <rect x="212" y="16" width="32" height="32" />
            </g>
            <rect x="-32" y="-32" width="276" height="128" fill="none" stroke="#2e8fdd" stroke-width="0.7" stroke-dasharray="4 3" />
            <IqLogo x="0" y="0" width="212" height="64" />
            <g font-family="var(--font-mono)" font-size="6" fill="#0265b5">
              <text x="32" y="-36" text-anchor="middle">X</text>
              <text x="-36" y="34" text-anchor="end">X</text>
              <text x="244" y="104" text-anchor="end">Safe area</text>
            </g>
          </svg>
        </div>
      </CaseFigure>

      <div class="mt-figure grid grid-cols-1 gap-x-gutter gap-y-10 lg:grid-cols-9">
        <div class="lg:col-span-5">
          <p class="label">Three signatures, each with a floor</p>
          <ul class="mt-4 border-t border-ink">
            <li v-for="item in sizes" :key="item.name" class="grid grid-cols-[minmax(0,11rem)_minmax(0,1fr)] items-center gap-6 border-b border-rule py-5">
              <span class="flex h-20 items-center"><IqLogo :variant="item.variant" :class="item.width" class="max-h-20" /></span>
              <span>
                <span class="block font-display text-title-s">{{ item.name }}</span>
                <span class="block text-small text-ink-2">{{ item.use }}</span>
                <span class="mt-1 block font-mono text-micro text-muted">Never below {{ item.min }}</span>
              </span>
            </li>
          </ul>
        </div>
        <div class="lg:col-span-4">
          <p class="label">Colour, by proportion</p>
          <div class="mt-4 flex h-72 flex-col gap-1.5" role="img" aria-label="Colour proportions: blues 60 percent, warm tones 30 percent, greys 10 percent.">
            <div v-for="band in palette" :key="band.share" class="flex gap-0" :style="{ flex: Number.parseInt(band.share) }">
              <span v-for="colour in band.colours" :key="colour" class="flex-1" :style="{ background: colour }" />
            </div>
          </div>
          <ul class="mt-4 grid gap-1.5 text-small text-ink-2">
            <li v-for="band in palette" :key="band.share" class="flex gap-3">
              <span class="w-10 font-mono text-micro text-muted">{{ band.share }}</span>{{ band.role }}
            </li>
          </ul>
        </div>
      </div>
    </CaseChapter>

    <!-- 06 -->
    <CaseChapter
      id="in-use"
      theme="theme-iq-slate"
      number="06"
      :total="total"
      title="The mark in use"
      claim="Rules are tested where the mark has to survive: on paper, on fabric, at sixteen pixels, in one colour."
    >
      <div class="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
        <figure v-for="(item, i) in mockups" :key="item.file" class="m-0" :class="['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'][i]">
          <img class="aspect-[5/4] w-full rounded-xl object-cover" :src="asset(item.file)" width="1400" height="1428" loading="lazy" :alt="item.alt">
          <figcaption class="mt-2 font-mono text-micro uppercase tracking-[0.06em] text-muted">{{ item.note }}</figcaption>
        </figure>
      </div>
    </CaseChapter>

    <!-- 07 -->
    <CaseChapter
      id="interface"
      theme="theme-iq"
      number="07"
      :total="total"
      title="The product interface"
      claim="Behind the landing page is a working tool, dense with contracts, batches and registries. There the brand steps back and the data leads."
    >
      <CaseProblem
        problem="The product is made of lists: contracts, batches, transfers, proofs of sustainability. They did not behave alike. Filtering changed from page to page, and row actions and column settings sat in different places."
        answer="One table layer under all ten lists. The same search and quick filters, row actions and column settings in a single pinned column, columns that flex to the window, and no sideways scroll."
      />
      <div class="prose mt-10">
        <p>
          I redesigned the application as a prototype that runs, with a compact layout that uses
          the whole screen and one way to preview a record beside its list. The names and figures
          in these screens are sample data.
        </p>
      </div>

      <CaseFigure number="6" caption="The home screen: the position, the open actions and the year so far, without scrolling.">
        <IqBrowserFrame>
          <img
            class="block w-full"
            :src="asset('app-dashboard.webp')"
            :srcset="`${asset('app-dashboard-1000.webp')} 1000w, ${asset('app-dashboard.webp')} 2000w`"
            sizes="(min-width: 64rem) 60rem, 92vw"
            width="2000"
            height="1250"
            loading="lazy"
            alt="The insetIQ dashboard: insets transferred this year, shortcuts to new records, inventory position and charts by contract."
          >
        </IqBrowserFrame>
      </CaseFigure>

      <CaseFigure number="7" caption="One table layer under ten lists. A list, a list with its preview, a record, and a blending flow.">
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <IqBrowserFrame v-for="shot in screens" :key="shot.file">
            <img
              class="block w-full"
              :src="asset(`${shot.file}-1000.webp`)"
              :srcset="`${asset(`${shot.file}-1000.webp`)} 1000w, ${asset(`${shot.file}.webp`)} 2000w`"
              sizes="(min-width: 64rem) 30rem, (min-width: 40rem) 45vw, 92vw"
              width="1000"
              height="625"
              loading="lazy"
              :alt="shot.alt"
            >
          </IqBrowserFrame>
        </div>
      </CaseFigure>

      <div class="mt-figure">
        <h3 class="h3">Three kinds of nothing</h3>
        <div class="prose mt-5">
          <p>
            This is where an engineering habit shaped the design. A cell can have nothing in it
            for three different reasons, and to the data they are three different things: a
            measurement that came out as zero, a value that is expected and has not arrived, and
            a field that does not apply to the record. In a registry the difference matters,
            because a figure on screen ends up in a sustainability claim. A missing emission
            value read as zero is a claim nobody measured.
          </p>
          <p>
            So I named the three cases, gave each one a single way to appear, and put the
            formatting in one small module that every table cell, preview and form reads from.
            A zero is written <strong>0</strong>, never padded to 0.0000, because decimals
            suggest a precision the number does not have.
          </p>
        </div>
      </div>

      <CaseFigure number="8" caption="The same three records, drawn loosely and drawn by the rule. On the left a reader has to guess; on the right the cell says which kind of nothing it is.">
        <div class="overflow-hidden rounded-xl bg-[#f7f8fc] ring-1 ring-rule">
          <table class="w-full border-collapse text-left text-small">
            <caption class="sr-only">How a zero, a missing value and a value that does not apply are displayed, without the rule and with it</caption>
            <thead>
              <tr class="border-b border-rule">
                <th scope="col" class="label px-4 py-3 max-sm:hidden">Field</th>
                <th scope="col" class="label px-4 py-3">What is true</th>
                <th scope="col" class="label px-4 py-3 text-right">Drawn loosely</th>
                <th scope="col" class="label px-4 py-3 text-right text-accent">By the rule</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="value in values" :key="value.name" class="border-b border-rule align-middle last:border-b-0">
                <td class="px-4 py-4 text-ink-2 max-sm:hidden">{{ value.field }}</td>
                <th scope="row" class="px-4 py-4 font-normal">
                  <span class="block font-display text-title-s">{{ value.name }}</span>
                  <span class="block text-ink-2">{{ value.truth }}</span>
                </th>
                <td class="px-4 py-4 text-right font-mono text-muted">
                  <template v-if="value.loose">{{ value.loose }}</template>
                  <span v-else class="inline-block rounded border border-dashed border-ink/35 px-2 py-0.5 text-micro">empty</span>
                </td>
                <td class="px-4 py-4 text-right font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.5rem)] leading-none font-semibold tracking-[-0.03em] text-accent">{{ value.glyph }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </CaseFigure>

      <div class="mt-figure">
        <CaseProblem
          problem="A prototype that works on my machine changes nothing in the product. The team maintaining the application had to be able to rebuild every list the same way, without me in the room."
          answer="The table layer left the prototype as a kit, with its documents, a working example and a prompt an AI assistant can follow to migrate an existing table."
        />
        <ul class="mt-8 grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="item in kit" :key="item.name" class="border-b border-rule py-3 lg:border-b-0">
            <span class="block font-display text-title-s">{{ item.name }}</span>
            <span class="block text-small text-ink-2">{{ item.text }}</span>
          </li>
        </ul>
      </div>
    </CaseChapter>

    <!-- 08 -->
    <CaseChapter
      id="lessons"
      theme="theme-iq-deep"
      number="08"
      :total="total"
      title="What it shows"
      claim="Three things this project made plain about directing work that many tools carry out."
    >
      <ol class="grid gap-x-gutter gap-y-8 border-t border-rule pt-8 md:grid-cols-3">
        <li v-for="(lesson, i) in lessons" :key="lesson.title">
          <p class="font-mono text-micro text-accent">{{ String(i + 1).padStart(2, '0') }}</p>
          <h3 class="mt-2 font-display text-title-s">{{ lesson.title }}</h3>
          <p class="mt-2 text-small text-ink-2">{{ lesson.text }}</p>
        </li>
      </ol>
      <p class="mt-12 flex flex-wrap gap-x-8 gap-y-3">
        <a class="arrow-link" href="https://insetiq.com" rel="noopener" data-external>Visit insetiq.com</a>
        <NuxtLink class="arrow-link" to="/work">All work</NuxtLink>
      </p>
    </CaseChapter>
  </article>
</template>
