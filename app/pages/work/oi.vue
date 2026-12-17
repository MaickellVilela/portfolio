<script setup lang="ts">
import { caseStudies } from '~/data/work'

const study = caseStudies.find((item) => item.slug === 'oi')!
const asset = (file: string) => `${useRuntimeConfig().app.baseURL}work/oi/${file}`

const chapters = [
  { id: 'audience', number: '01', title: 'Who was on the other side' },
  { id: 'competitors', number: '02', title: 'What everyone else was doing' },
  { id: 'design', number: '03', title: 'The first 600 pixels' },
  { id: 'build', number: '04', title: 'Coded for speed' },
  { id: 'system', number: '05', title: 'One system, design to code' },
  { id: 'checkout', number: '06', title: 'The checkout, and what production showed' },
  { id: 'lessons', number: '07', title: 'What it shows' },
]
const total = chapters.length

// What the research found, and what each finding decided.
const findings = [
  { found: 'Half of the audience had not finished high school.', decided: 'Plain words, short lines, one offer at a time.' },
  { found: 'Mobile data ran at about a quarter of the speed of home internet.', decided: 'A page light enough to open on mobile data.' },
  { found: 'One device in four had a small screen and little processing power.', decided: 'No photographs on the phone version, and text sized for a small screen.' },
  { found: 'Nine in ten bought on a smartphone, most of the time away from home.', decided: 'The phone was designed and coded first. The desktop followed.' },
]

const studied = [
  'Read the content of every competitor’s page',
  'Benchmarked each one on PageSpeed Insights',
  'Compared what they said above the fold',
  'Checked how each used the brand guidelines',
  'Inspected the frameworks they were built on',
]

const designRules = [
  { name: 'Phone first', text: 'Designed and built for the phone, then widened for the desktop.' },
  { name: 'No bitmap', text: 'The phone version carries no photographs. Colour, type and vector shapes do the work.' },
  { name: 'A reason to scroll', text: 'The fold sits near 600 pixels, and something useful is always cut by it.' },
  { name: 'The offer repeats', text: 'The button to subscribe returns after every block, so it is never far away.' },
  { name: 'Readable', text: 'Text sizes and contrast chosen for small screens in daylight.' },
]

const buildFacts = [
  { name: 'Next.js on Vercel', text: 'Pages rendered ahead of time and served from the edge.' },
  { name: 'Tailwind, just in time', text: 'Only the styles the page uses are shipped.' },
  { name: 'Measured, then fixed', text: 'Vercel’s field data pointed to each slow spot, one at a time.' },
  { name: 'One week', text: 'From the approved design to the page in production.' },
]

// PageSpeed Insights, out of 100.
const scores = [
  { label: 'Competitors, average', value: 23 },
  { label: 'Best competitor', value: 50 },
  { label: 'This page', value: 99, ours: true },
]

const lessons = [
  {
    title: 'Speed is a design decision',
    text: 'The score came from choices made before any code: no photographs on the phone, flat colour, vector shapes. The build only had to keep what the design had already saved.',
  },
  {
    title: 'Research sets the budget',
    text: 'Knowing the device and the network of the people buying turned “make it fast” into limits a layout could be checked against.',
  },
  {
    title: 'Production is the last test',
    text: 'The label that confused people and the field tapped twice only showed with real orders. The work was planned to keep going after launch.',
  },
]

usePageSeo({
  title: 'Oi Fibra: a page for a slow phone',
  description:
    'Case study: research, design and front-end for a dealer of the telecom operator Oi. A landing page that scored 99 on PageSpeed Insights against a best competitor at 50, and a checkout built on the same design system.',
  path: '/work/oi',
  imageAlt: 'The landing page and the checkout on phone and desktop screens, laid on white blocks with green accents.',
  image: 'og/oi.jpg',
  type: 'article',
})
</script>

<template>
  <article class="case">
    <header id="overview" data-ruler="Overview" class="theme-oi">
      <div class="wrap pt-[clamp(2.5rem,2rem+3vw,5rem)] pb-[clamp(2.5rem,2rem+3vw,4.5rem)]">
        <p class="label">
          <NuxtLink class="text-inherit" to="/work">Work</NuxtLink> <span aria-hidden="true">/</span> Case study
        </p>
        <div class="mt-[clamp(1.75rem,1.25rem+2.5vw,3.5rem)] grid grid-cols-1 items-end gap-x-gutter gap-y-6 lg:grid-cols-12">
          <h1 class="display max-w-[10ch] lg:col-span-6">A page for a slow phone</h1>
          <p class="lead max-w-measure lg:col-span-6">{{ study.deck }}</p>
        </div>
        <img
          class="mt-[clamp(2rem,1.5rem+2.5vw,4rem)] block h-auto w-full rounded-xl"
          :src="asset('landing.webp')"
          width="1920"
          height="1080"
          fetchpriority="high"
          alt="The landing page on a phone and on a desktop screen, with the first step of the checkout beside them, laid on white blocks with green accents."
        >
      </div>
    </header>

    <!-- Brief -->
    <section class="theme-oi-white">
      <div class="wrap py-[clamp(3rem,2.5rem+3vw,5.5rem)]" aria-labelledby="brief-title">
        <div class="grid grid-cols-1 gap-x-gutter gap-y-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <h2 id="brief-title" class="label">Brief</h2>
            <dl class="meta mt-4">
              <div><dt>Role</dt><dd>{{ study.role }}</dd></div>
              <div><dt>Period</dt><dd>{{ study.period }}</dd></div>
              <div><dt>Client</dt><dd>An authorised dealer of Oi, Brazil</dd></div>
              <div><dt>Scope</dt><dd>Research, competitor analysis, interface design, design system, front-end build</dd></div>
            </dl>
          </div>

          <div class="grid gap-9 lg:col-span-7 lg:col-start-6">
            <div>
              <h3 class="label">The situation</h3>
              <p class="h3 mt-2.5 font-normal">
                Oi is one of Brazil’s largest telecom operators and sells through authorised
                dealers. One of them needed a page to sell fibre internet, and then a checkout to
                take the order.
              </p>
            </div>
            <div>
              <h3 class="label">What I did</h3>
              <p class="h3 mt-2.5 font-normal">
                Researched the audience and the competition, designed the page and the checkout,
                built the design system, and wrote the front-end.
              </p>
            </div>
            <div>
              <h3 class="label">What it shows</h3>
              <p class="h3 mt-2.5 font-normal">
                Design and engineering held by one person, with a result that can be measured: a
                PageSpeed score of 99 where the best competitor reached 50.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="theme-oi">
      <CaseChapterRail class="wrap py-section-tight" :chapters="chapters" label="Seven chapters" />
    </div>

    <CaseChapter
      id="audience"
      theme="theme-oi-white"
      number="01"
      :total="total"
      title="Who was on the other side"
      claim="The page sold home fibre to people reading it on a small phone, on mobile data, somewhere other than home."
    >
      <div class="border-t border-ink" role="table" aria-label="What the research found and what it decided">
        <div class="hidden grid-cols-2 gap-x-gutter border-b border-rule py-3 md:grid" role="row">
          <span class="label" role="columnheader">What the research found</span>
          <span class="label text-accent" role="columnheader">What it decided</span>
        </div>
        <div v-for="item in findings" :key="item.found" class="grid grid-cols-1 gap-x-gutter gap-y-1.5 border-b border-rule py-5 md:grid-cols-2" role="row">
          <span class="text-ink-2" role="cell">{{ item.found }}</span>
          <span class="font-display text-title-s" role="cell">{{ item.decided }}</span>
        </div>
      </div>
      <p class="mt-5 text-small text-muted">Sources: IBGE education data, and analytics from similar services.</p>
    </CaseChapter>

    <CaseChapter
      id="competitors"
      theme="theme-oi-ink"
      number="02"
      :total="total"
      title="What everyone else was doing"
      claim="Every dealer sells the same plans at the same prices. The pages were the only thing that could differ, and they were all slow."
    >
      <CaseFigure number="1" caption="Every competitor’s page, captured whole and compared side by side.">
        <img class="block w-full rounded-xl" :src="asset('competitors.webp')" width="1800" height="1198" loading="lazy" alt="A dark board with eight competitor pages captured from top to bottom and laid side by side.">
      </CaseFigure>

      <ul class="grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-2 lg:grid-cols-5">
        <li v-for="item in studied" :key="item" class="border-b border-rule py-4 text-ink-2 lg:border-b-0">{{ item }}</li>
      </ul>

      <div class="prose mt-figure max-w-measure">
        <p>
          The fastest of them scored 50 out of 100 on PageSpeed Insights, and the average was
          23. For an audience on mobile data, a page that opened at once would be ahead before
          anyone read a word of it.
        </p>
      </div>
    </CaseChapter>

    <CaseChapter
      id="design"
      theme="theme-oi-white"
      number="03"
      :total="total"
      title="The first 600 pixels"
      claim="The design was drawn to be fast. What could not load quickly on a weak phone was left out of the layout."
    >
      <div class="grid grid-cols-1 items-center gap-x-gutter gap-y-10 lg:grid-cols-12">
        <figure class="lg:col-span-7">
          <img class="mx-auto block h-auto w-full max-w-[44rem]" :src="asset('phone.webp')" width="1400" height="1269" loading="lazy" alt="The landing page on a phone, shown in perspective. A dotted line marks the fold at about 600 pixels, just below the first plan and its button.">
          <figcaption class="mt-4 border-t border-rule pt-3 text-small text-muted"><span class="label mr-2">Fig. 2</span>The phone version. The dotted line is the fold.</figcaption>
        </figure>
        <ul class="border-t border-ink lg:col-span-5">
          <li v-for="rule in designRules" :key="rule.name" class="border-b border-rule py-4">
            <span class="block font-display text-title-s">{{ rule.name }}</span>
            <span class="mt-1 block text-small text-ink-2">{{ rule.text }}</span>
          </li>
        </ul>
      </div>
    </CaseChapter>

    <CaseChapter
      id="build"
      theme="theme-oi"
      number="04"
      :total="total"
      title="Coded for speed"
      claim="I wrote the front-end myself, so nothing the design had saved was lost on the way to production."
    >
      <CaseFigure number="3" caption="Field data from real visits, used to find and fix one slow spot at a time.">
        <img class="mx-auto block h-auto w-full max-w-[58rem]" :src="asset('analytics.webp')" width="1800" height="1157" loading="lazy" alt="Performance dashboards on desktop, phone and tablet, showing a real experience score of 97 and charts of loading times by page.">
      </CaseFigure>

      <ul class="grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="fact in buildFacts" :key="fact.name" class="border-b border-rule py-4 lg:border-b-0">
          <span class="block font-display text-title-s">{{ fact.name }}</span>
          <span class="mt-1 block text-small text-ink-2">{{ fact.text }}</span>
        </li>
      </ul>

      <figure class="mt-figure">
        <div class="grid grid-cols-1 gap-y-5 border-t border-ink pt-6" role="img" aria-label="PageSpeed Insights scores out of 100: competitors on average 23, the best competitor 50, this page 99.">
          <div v-for="score in scores" :key="score.label" class="grid grid-cols-[minmax(0,11rem)_1fr] items-center gap-x-5 sm:grid-cols-[14rem_1fr]" aria-hidden="true">
            <span class="text-small" :class="score.ours ? 'font-medium text-ink' : 'text-ink-2'">{{ score.label }}</span>
            <span class="flex items-center gap-3">
              <span class="block h-7 rounded-sm" :class="score.ours ? 'bg-accent' : 'bg-rule'" :style="{ width: `${score.value * 0.88}%` }" />
              <span class="font-display text-title-s tabular-nums" :class="score.ours ? 'text-accent' : 'text-ink-2'">{{ score.value }}</span>
            </span>
          </div>
        </div>
        <figcaption class="mt-5 border-t border-rule pt-3 text-small text-muted"><span class="label mr-2">Fig. 4</span>PageSpeed Insights, out of 100, measured in production. The largest element on the page painted in half a second.</figcaption>
      </figure>
    </CaseChapter>

    <CaseChapter
      id="system"
      theme="theme-oi-ink"
      number="05"
      :total="total"
      title="One system, design to code"
      claim="The work was expected to last, so every piece was made as a token or a component, in the design file and in the code alike."
    >
      <CaseFigure number="5" caption="Colour, type and the two buttons that carry the offer.">
        <img class="block w-full rounded-xl" :src="asset('system.webp')" width="1920" height="1080" loading="lazy" alt="The design system’s first pieces on white blocks: the logo, two typefaces, four colours and two buttons, green and yellow.">
      </CaseFigure>
      <CaseFigure number="6" caption="The system grown for the checkout: fields in every state, selects, channel logos and icons.">
        <img class="block w-full rounded-xl" :src="asset('system-shop.webp')" width="1920" height="1080" loading="lazy" alt="More pieces of the design system on white blocks: text fields in normal, valid and error states, selects, buttons, channel logos, colours and icons.">
      </CaseFigure>
    </CaseChapter>

    <CaseChapter
      id="checkout"
      theme="theme-oi-white"
      number="06"
      :total="total"
      title="The checkout, and what production showed"
      claim="Four steps on a phone: address, plan, payment, confirmation. Then real orders showed two things no review had caught."
    >
      <CaseFigure number="7" caption="The checkout on a phone. A check mark confirms each field as it is filled in correctly.">
        <img class="block w-full rounded-xl" :src="asset('checkout-mobile.webp')" width="1920" height="1080" loading="lazy" alt="Three phone screens of the checkout: the address form, the choice of plan and the confirmation that the order was sent.">
      </CaseFigure>
      <CaseFigure number="8" caption="The same step on a desktop. The form stays narrow so fields stack and read in order; the extra width shows the chosen plan.">
        <img class="block w-full rounded-xl" :src="asset('checkout-desktop.webp')" width="1920" height="1080" loading="lazy" alt="The payment step of the checkout on a desktop screen, with the form on the left and the chosen plan summarised on the right.">
      </CaseFigure>

      <CaseProblem
        problem="Many orders arrived with a contact phone that was wrong or did not exist. In tests, people buying a new line read “phone number” as the place to choose the number they wanted."
        answer="The label was changed to ask for a contact phone number."
      />
      <CaseProblem
        problem="The list of cities loads after the state is chosen. On a slow network that took more than three seconds, and people tapped the field twice."
        answer="Fields that are not ready stay disabled, so the form is filled in order, and a loader shows the list is on its way."
      />
    </CaseChapter>

    <CaseChapter
      id="lessons"
      theme="theme-oi-ink"
      number="07"
      :total="total"
      title="What it shows"
      claim="Three things this project settled for me."
    >
      <ol class="grid grid-cols-1 gap-x-gutter border-t border-ink md:grid-cols-3">
        <li v-for="(lesson, index) in lessons" :key="lesson.title" class="border-b border-rule py-6 md:border-b-0">
          <span class="label text-accent">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="h3 mt-3">{{ lesson.title }}</h3>
          <p class="mt-3 text-ink-2">{{ lesson.text }}</p>
        </li>
      </ol>
    </CaseChapter>

    <CaseNext after="oi" />
  </article>
</template>
