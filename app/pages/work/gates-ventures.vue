<script setup lang="ts">
import { caseStudies } from '~/data/work'

const study = caseStudies.find((item) => item.slug === 'gates-ventures')!
const asset = (file: string) => `${useRuntimeConfig().app.baseURL}work/gates-ventures/${file}`

const chapters = [
  { id: 'study', number: '01', title: 'A study that had to be read' },
  { id: 'templates', number: '02', title: 'Four ways into one study' },
  { id: 'system', number: '03', title: 'Editors change it, not engineers' },
  { id: 'lessons', number: '04', title: 'What it shows' },
]
const total = chapters.length

const templates = [
  { kind: 'home', name: 'Opening', text: 'States what the study is about and sends the reader to a chapter.' },
  { kind: 'chapter', name: 'Chapter', text: 'A long read. The sidebar follows the reader and marks the section in view; references sit at the end of each part.' },
  { kind: 'timeline', name: 'Timeline', text: 'The history of the field as events on a line, readable on a phone as well as a desk.' },
  { kind: 'companies', name: 'Directory', text: 'Every company in the study, filtered by what it does. A profile opens over the list and closes back onto it.' },
] as const

// From the people who write the study to the people who read it.
const flow = [
  { name: 'Editors', text: 'Write and correct the study in a headless CMS.' },
  { name: 'Typed content', text: 'Each kind of content has a model generated from the CMS, so code and content agree.' },
  { name: 'Templates', text: 'Six layouts and a library of components turn content into pages.' },
  { name: 'Sign-in', text: 'Corporate accounts only. A reader without access gets a clear page saying so.' },
  { name: 'Readers', text: 'The study, on a phone or a desk.' },
]

const built = [
  { name: 'Nuxt 3 and TypeScript', text: 'Server-rendered pages, typed from the content model to the component.' },
  { name: 'Written by hand', text: 'Every style and breakpoint, matched to the design on phone, tablet and desktop.' },
  { name: 'Tested and released by pipeline', text: 'Component tests, and builds that run in a pipeline.' },
  { name: 'Three months', text: 'From an empty repository to the finished site.' },
]

const lessons = [
  {
    title: 'Fidelity is engineering',
    text: 'The design came from another team. Building it true on every screen, with real content of any length, is where most of the decisions were.',
  },
  {
    title: 'Content belongs to its editors',
    text: 'A study is corrected by the people who know the science. The site was built so they could do it without asking a developer.',
  },
  {
    title: 'Structure is what helps a reader',
    text: 'A sidebar that knows where you are, a profile that returns you to the list, references where they are needed: none of it is decoration.',
  },
]

usePageSeo({
  title: 'Gates Ventures: a study built to be read',
  description:
    'Case study: the front-end of a long scientific study commissioned by Gates Ventures. Four page templates on Nuxt 3 and TypeScript, content managed in a headless CMS, corporate sign-in, tests and a release pipeline.',
  path: '/work/gates-ventures',
  imageAlt: 'Four page templates drawn as structure: an opening, a chapter with a sidebar, a timeline and a directory with an open profile.',
  image: 'og/gates-ventures.jpg',
  type: 'article',
})
</script>

<template>
  <article class="case">
    <header id="overview" data-ruler="Overview" class="theme-gv-ink relative isolate overflow-hidden">
      <div class="wrap relative z-10 flex min-h-[196vw] flex-col pt-[clamp(2.5rem,2rem+3vw,5rem)] pb-10 sm:min-h-[108vw] lg:min-h-[max(34rem,40vw)] lg:justify-center lg:pb-[clamp(2.5rem,2rem+3vw,5rem)]">
        <div class="lg:max-w-[44%]">
          <p class="label">
            <NuxtLink class="text-inherit" to="/work">Work</NuxtLink> <span aria-hidden="true">/</span> Case study
          </p>
          <h1 class="display mt-[clamp(1.75rem,1.25rem+2.5vw,3.5rem)] max-w-[10ch]">A study built to be read</h1>
          <p class="lead mt-7 max-w-measure">{{ study.deck }}</p>
        </div>
      </div>
      <!-- The cover scene through three more cameras, one per window shape, each leaving soft ground under the text -->
      <picture class="absolute inset-0 block">
        <source media="(min-width: 1024px)" :srcset="`${asset('header-1440.webp')} 1440w, ${asset('header-2400.webp')} 2400w`" sizes="100vw" width="2400" height="1050">
        <source media="(min-width: 640px)" :srcset="asset('header-tablet.webp')" width="1400" height="1400">
        <img
          class="size-full object-cover object-bottom lg:object-right"
          :src="asset('header-mobile.webp')"
          width="800"
          height="1600"
          fetchpriority="high"
          alt="Two of the site’s page templates as wireframes on a stage of dark blocks, each joined by a line of light to a tile of code: a Vue component and the theme’s values."
        >
      </picture>
    </header>

    <!-- Brief -->
    <section class="theme-gv-white">
      <div class="wrap py-[clamp(3rem,2.5rem+3vw,5.5rem)]" aria-labelledby="brief-title">
        <div class="grid grid-cols-1 gap-x-gutter gap-y-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <h2 id="brief-title" class="label">Brief</h2>
            <dl class="meta mt-4">
              <div><dt>Role</dt><dd>{{ study.role }}</dd></div>
              <div><dt>Period</dt><dd>{{ study.period }}</dd></div>
              <div><dt>Client</dt><dd>Gates Ventures</dd></div>
              <div><dt>Scope</dt><dd>Front-end build, CMS integration, authentication, responsive behaviour, tests</dd></div>
              <div><dt>Design</dt><dd>The Thinklogic design team</dd></div>
              <div><dt>Shown here</dt><dd>Wireframes. The project is under a non-disclosure agreement.</dd></div>
            </dl>
          </div>

          <div class="grid gap-9 lg:col-span-7 lg:col-start-6">
            <div>
              <h3 class="label">The situation</h3>
              <p class="h3 mt-2.5 font-normal">
                Gates Ventures commissioned a long study of an emerging field of science: the
                biology, its history, and the companies working in it. It needed to reach its
                readers as a site, not as a document.
              </p>
            </div>
            <div>
              <h3 class="label">What I did</h3>
              <p class="h3 mt-2.5 font-normal">
                Built the front-end from an empty repository: the page templates, the component
                library, the connection to the CMS and the sign-in.
              </p>
            </div>
            <div>
              <h3 class="label">What it shows</h3>
              <p class="h3 mt-2.5 font-normal">
                Engineering another team’s design to the letter, for a client where precision is
                the brief.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="theme-gv">
      <CaseChapterRail class="wrap py-section-tight" :chapters="chapters" label="Four chapters" />
    </div>

    <CaseChapter
      id="study"
      theme="theme-gv-white"
      number="01"
      :total="total"
      title="A study that had to be read"
      claim="On paper the study read from front to back. On a screen, people arrive in the middle, look for one company, and leave."
    >
      <CaseProblem
        problem="Chapters of science, dozens of company profiles and a long list of references. As a document, finding one fact meant scrolling past all the others."
        answer="A site with four kinds of page, each built for one way of reading: starting, studying, following the history, and looking something up."
      />
    </CaseChapter>

    <CaseChapter
      id="templates"
      theme="theme-gv"
      number="02"
      :total="total"
      title="Four ways into one study"
      claim="Each template answers one question a reader brings. The project is under a non-disclosure agreement, so the pages appear here as wireframes."
    >
      <ul class="grid grid-cols-1 gap-x-gutter gap-y-12 md:grid-cols-2">
        <li v-for="(template, index) in templates" :key="template.kind">
          <GatesWireframe :kind="template.kind" />
          <p class="label mt-4 text-accent">{{ String(index + 1).padStart(2, '0') }}</p>
          <h3 class="h3 mt-2">{{ template.name }}</h3>
          <p class="mt-2 max-w-measure text-ink-2">{{ template.text }}</p>
        </li>
      </ul>
    </CaseChapter>

    <CaseChapter
      id="system"
      theme="theme-gv-ink"
      number="03"
      :total="total"
      title="Editors change it, not engineers"
      claim="Every word of the study lives in a CMS. Nothing in it is written into the code."
    >
      <ol class="grid grid-cols-1 border-t border-ink md:grid-cols-5">
        <li v-for="(step, index) in flow" :key="step.name" class="relative border-b border-rule py-5 md:border-b-0 md:pr-6">
          <span class="flex h-5 items-center gap-3">
            <span class="label text-accent">{{ String(index + 1).padStart(2, '0') }}</span>
            <span v-if="index < flow.length - 1" class="hidden h-px flex-1 bg-rule md:block" aria-hidden="true" />
            <span v-if="index < flow.length - 1" class="hidden text-muted md:block" aria-hidden="true">→</span>
          </span>
          <span class="h3 mt-3 block">{{ step.name }}</span>
          <span class="mt-2 block text-small text-ink-2">{{ step.text }}</span>
        </li>
      </ol>

      <ul class="mt-figure grid grid-cols-1 gap-x-gutter border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="item in built" :key="item.name" class="border-b border-rule py-4 lg:border-b-0">
          <span class="block font-display text-title-s">{{ item.name }}</span>
          <span class="mt-1 block text-small text-ink-2">{{ item.text }}</span>
        </li>
      </ul>
    </CaseChapter>

    <CaseChapter
      id="lessons"
      theme="theme-gv-white"
      number="04"
      :total="total"
      title="What it shows"
      claim="Three things this build made plain."
    >
      <ol class="grid grid-cols-1 gap-x-gutter border-t border-ink md:grid-cols-3">
        <li v-for="(lesson, index) in lessons" :key="lesson.title" class="border-b border-rule py-6 md:border-b-0">
          <span class="label text-accent">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="h3 mt-3">{{ lesson.title }}</h3>
          <p class="mt-3 text-ink-2">{{ lesson.text }}</p>
        </li>
      </ol>
    </CaseChapter>

    <CaseNext after="gates-ventures" />
  </article>
</template>
