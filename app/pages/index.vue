<script setup lang="ts">
import { careerYears } from '~/data/site'

const years = careerYears()
import { site } from '~/data/site'
import { caseStudies, experience } from '~/data/work'

const now = caseStudies.find((item) => item.slug === 'now')!

const iq = caseStudies.find((item) => item.slug === 'insetiq')!
const base = useRuntimeConfig().app.baseURL
// The mosaic leads with the two widest pictures; the cases with their own section stay out.
const mosaicOrder = ['kitchen-united', 'wing', 'oi', 'data-sources', 'gates-ventures']
const more = mosaicOrder.map((slug) => caseStudies.find((item) => item.slug === slug && item.published)).filter((item) => !!item)
const asset = (file: string) => `${base}work/now/${file}`

// Employers, for structured data: current ones and earlier ones.
const employers = experience.filter((item) => item.organisation !== 'Earlier work')
const current = employers.filter((item) => item.period.endsWith('present'))
const past = employers.filter((item) => !item.period.endsWith('present'))

const seo = usePageSeo({
  title: `${site.name} · ${site.role}`,
  description: site.description,
  path: '/',
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: site.name,
        url: seo.url,
        image: seo.image,
        jobTitle: 'Founder and product lead, NOW',
        description: site.description,
        email: `mailto:${site.email}`,
        sameAs: [site.linkedin, site.github],
        knowsAbout: ['Product leadership', 'Product strategy', 'Product design', 'Design systems', 'AI products', 'AI agents', 'Frontend engineering', 'iOS development'],
        worksFor: current.map((item) => ({ '@type': 'Organization', name: item.organisation })),
        alumniOf: past.map((item) => ({ '@type': 'Organization', name: item.organisation.replace(', through Zaga Labs', '') })),
      }),
    },
  ],
})

// What I can be trusted to lead, each with the evidence behind it.
const capabilities = [
  {
    name: 'Product strategy',
    line: 'Finding the one job a product must do first, and writing down what waits.',
    evidence: 'NOW’s strategy is a ladder that releases investment one rung at a time.',
    to: '/work/now#strategy',
  },
  {
    name: 'Systems thinking',
    line: 'Designing for the whole: incentives, loops and the parts that must agree.',
    evidence: 'Seven surfaces and two watch platforms held together by one workout object.',
    to: '/work/now#ecosystem',
  },
  {
    name: 'AI-native products',
    line: 'Making language an input and holding a model’s answer to the same standard as a person’s.',
    evidence: 'Natural-language workouts, an assistant bridge and an evaluation with deterministic checks.',
    to: '/work/now#conversation',
  },
  {
    name: 'Design leadership',
    line: 'Research, interaction, brand and design systems, and the teams that practise them.',
    evidence: 'Head of Design at Magrathea Labs, where I built the team from nothing.',
    to: '/about#trajectory',
  },
  {
    name: 'Engineering fluency',
    line: 'Knowing what is feasible because I have built it: web, native, tests and contracts.',
    evidence: 'A decade of shipping frontend and native code, before and alongside the design work.',
    to: '/work/now#engineering',
  },
  {
    name: 'AI-enabled operations',
    line: 'Organising agents like a team: ownership, hand-backs, limits of autonomy, quality gates.',
    evidence: 'One person and a set of AI agents building for five platforms under written rules.',
    to: '/work/now#agents',
  },
]

const shots = [
  { file: 'iphone-01-home.webp', alt: 'NOW on iPhone: the home screen with today’s workout.' },
  { file: 'iphone-03-workout.webp', alt: 'NOW on iPhone: a workout with its step chart.' },
  { file: 'iphone-04-editor.webp', alt: 'NOW on iPhone: the workout editor.' },
]

const dimensions = [
  {
    name: 'AI as an interface',
    line: 'When a sentence, a photo or a conversation is how someone tells the product what they want.',
  },
  {
    name: 'AI as a product capability',
    line: 'Models, tools, agents and protocols built into a real product, with cost, safety and quality accounted for.',
  },
  {
    name: 'AI as a workforce multiplier',
    line: 'Work delegated to specialised agents, with clear responsibility and a person who stays accountable.',
  },
]
</script>

<template>
  <div>
    <!-- 01 · Thesis: type as landscape, a route across it -->
    <section id="intro" data-ruler="Intro" class="theme-pine relative isolate flex min-h-[calc(100svh-3.8125rem)] flex-col overflow-hidden" aria-labelledby="hero-title">
      <div class="absolute inset-0 -z-10">
        <HomeTerrainCanvas />
      </div>

      <div class="wrap flex flex-1 flex-col pt-[clamp(1.25rem,min(1rem+4vw,7svh),5rem)] pb-[clamp(1.25rem,min(1rem+2vw,5svh),3rem)]">
        <div class="flex items-start justify-between gap-6">
          <p class="label text-ink-2">{{ site.role }}</p>
          <p class="label hidden text-right sm:block">Southern Brazil<br>UTC−3</p>
        </div>

        <div class="flex flex-1 flex-col md:justify-center md:pb-[4svh]">
        <h1 id="hero-title" class="mega mt-[clamp(1rem,min(1rem+3vw,5svh),4rem)] max-w-[11ch] text-[clamp(2rem,min(0.9rem+6.2vw,13.5svh),9rem)] md:max-w-[15ch] md:text-[clamp(2.5rem,min(1rem+4.4vw,10svh),6rem)] [@media(max-height:40rem)_and_(min-width:48rem)]:max-w-[22ch] [@media(max-height:28rem)_and_(min-width:40rem)]:max-w-[26ch] [@media(max-height:28rem)_and_(min-width:40rem)]:text-[clamp(1.75rem,9.5svh,3rem)]">
          I turn complex problems into <span class="voice text-lime">coherent</span> products
        </h1>

        <div class="grid grid-cols-1 gap-y-8 max-md:mt-6 md:mt-[clamp(1.25rem,4svh,2.5rem)] md:gap-y-[clamp(1.25rem,4svh,2.5rem)]">
          <p class="max-w-[34rem] text-lead text-ink max-sm:max-w-[17.5rem] max-sm:text-[1.0625rem] max-sm:leading-[1.5] [@media(max-height:28rem)]:text-body">
            Strategy, human experience, engineering and AI, decided together.
            {{ years.Word }} years in, with my hands still on the work.
          </p>
          <div class="flex flex-wrap items-center gap-x-7 gap-y-3 max-[25rem]:flex-col max-[25rem]:items-start max-[25rem]:gap-y-4" data-route-clear>
            <NuxtLink class="button" to="/work/now">See NOW, the case study</NuxtLink>
            <NuxtLink class="arrow-link" to="/contact">Contact</NuxtLink>
          </div>
        </div>
        </div>
      </div>
    </section>

    <!-- 02 · The person: portrait and the years on one scale -->
    <section id="about" data-ruler="About" class="theme-racing overflow-hidden" aria-labelledby="person-title">
      <div class="wrap py-section">
        <div class="grid grid-cols-1 items-end gap-x-gutter gap-y-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <h2 id="person-title" class="h2 max-w-[13ch]">
              From the interface <span class="voice">to the whole product.</span>
            </h2>
            <figure class="mx-auto mt-[clamp(1.75rem,5svh,3rem)] w-[min(64vw,17rem)] lg:mx-0 lg:w-[min(100%,calc(clamp(13rem,38svh,28rem)*0.6655))] lg:pl-5">
              <div class="relative">
                <div class="absolute -top-5 -left-5 h-3/5 w-3/5 bg-pine" aria-hidden="true" />
                <div class="absolute -right-3 bottom-8 h-28 w-1.5 bg-lime" aria-hidden="true" />
                <img
                  class="relative w-full"
                  :src="`${base}images/maickell-vilela-colour.webp`"
                  width="366"
                  height="550"
                  loading="lazy"
                  decoding="async"
                  alt="Maickell Vilela, in a dark leather jacket over a white T-shirt."
                >
              </div>
              <figcaption class="label mt-4 text-ink-2">Maickell Vilela · Southern Brazil</figcaption>
            </figure>
          </div>

          <div class="lg:col-span-8 lg:pl-[4%]">
            <p class="lead max-w-136 text-ink">
              {{ years.Word }} years of design, engineering and team leadership now go into one job:
              deciding what a product should be, and getting it built.
            </p>
            <HomeTrajectoryChart class="mt-[clamp(1.25rem,3.5svh,2.5rem)]" />
            <p class="mt-6"><NuxtLink class="arrow-link" to="/about">About me</NuxtLink></p>
          </div>
        </div>
      </div>
    </section>

    <!-- 03 · The proof: NOW, in its own colours -->
    <!-- NOW takes the section over: its own ground, mark and lime -->
    <section id="now" data-ruler="NOW, case study" class="theme-now overflow-hidden" aria-labelledby="featured-title">
      <div class="wrap pt-[clamp(1.75rem,5svh,3.5rem)]">
        <div class="flex flex-wrap justify-between gap-x-8 gap-y-1 border-b border-rule pb-4">
          <p class="label">Case study 01</p>
          <p class="label">{{ now.role }} · {{ now.period }}</p>
        </div>

        <div class="grid grid-cols-1 gap-x-gutter lg:grid-cols-12">
          <div class="py-[clamp(1.75rem,5svh,3.5rem)] lg:col-span-5 lg:self-center">
            <img class="w-[min(56%,15rem)]" :src="asset('now-logo-two-tone-dark.svg')" width="873" height="207" loading="lazy" decoding="async" alt="NOW">
            <h2 id="featured-title" class="h2 mt-6 text-[clamp(2rem,1.4rem+2vw,3.25rem)] max-w-[16ch]">
              <NuxtLink class="text-ink no-underline hover:text-ink" to="/work/now">Building a connected sports ecosystem</NuxtLink>
            </h2>
            <p class="lead mt-5 max-w-[30ch] text-ink-2">A training session, carried from whoever wrote it to the watch that runs it.</p>
            <p class="mt-8">
              <NuxtLink
                class="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#a8f41b] px-6 font-semibold text-[#0b0b0c] no-underline transition-colors hover:bg-white hover:text-[#0b0b0c]"
                to="/work/now"
              >Read the case study <span aria-hidden="true">→</span></NuxtLink>
            </p>
          </div>

          <CasePhoneStage
            class="lg:col-span-7 lg:min-h-[clamp(24rem,62svh,34rem)] lg:self-stretch"
            layout="stagger"
            :shots="shots.map((shot) => ({ src: asset(shot.file), alt: shot.alt }))"
          />
        </div>

        <div class="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-rule py-4">
          <ul class="flex flex-wrap gap-x-5 gap-y-1 font-mono text-micro tracking-label text-ink-2 uppercase" aria-label="What this case shows">
            <li v-for="(theme, i) in now.themes" :key="theme" class="flex items-baseline gap-x-5">
              <span v-if="i" class="text-muted" aria-hidden="true">/</span>{{ theme }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- insetIQ takes its own section: its lilac ground, its floor, one of its scenes -->
    <section id="insetiq" data-ruler="insetIQ, case study" class="theme-iq relative isolate overflow-hidden" aria-labelledby="insetiq-title">
      <IqIsoGrid class="-z-10 text-[#5d74c9]" />
      <div class="wrap pt-[clamp(1.75rem,5svh,3.5rem)]">
        <div class="flex flex-wrap justify-between gap-x-8 gap-y-1 border-b border-rule pb-4">
          <p class="label">Case study 02</p>
          <p class="label">For World Energy · {{ iq.period }}</p>
        </div>

        <div class="grid grid-cols-1 items-center gap-x-gutter lg:grid-cols-12">
          <div class="order-last pb-[clamp(1.75rem,5svh,3.5rem)] lg:order-none lg:col-span-5 lg:py-[clamp(1.75rem,5svh,3.5rem)]">
            <IqLogo class="w-[min(52%,12rem)]" />
            <h2 id="insetiq-title" class="h2 mt-6 text-[clamp(2rem,1.4rem+2vw,3.25rem)]">
              <NuxtLink class="text-ink no-underline hover:text-ink" to="/work/insetiq">A registry you can picture</NuxtLink>
            </h2>
            <p class="lead mt-5 max-w-[30ch] text-ink-2">One person directing, many tools executing: 3D by hand, images and code with AI.</p>
            <p class="mt-8">
              <NuxtLink
                class="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#02559b] px-6 font-semibold text-white no-underline transition-colors hover:bg-[#1b2233] hover:text-white"
                to="/work/insetiq"
              >Read the case study <span aria-hidden="true">→</span></NuxtLink>
            </p>
          </div>
          <IqLoopVideo
            class="lg:col-span-7"
            ratio="16 / 10"
            :zoom="1.6"
            :src="`${base}work/insetiq/hub.mp4`"
            :poster="`${base}work/insetiq/hub-poster.webp`"
            label="Many small blue, orange and glass blocks rising and settling into a single cube."
          />
        </div>

        <div class="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-rule py-4">
          <ul class="flex flex-wrap gap-x-5 gap-y-1 font-mono text-micro tracking-label text-ink-2 uppercase" aria-label="What this case shows">
            <li v-for="(theme, i) in iq.themes" :key="theme" class="flex items-baseline gap-x-5">
              <span v-if="i" class="text-muted" aria-hidden="true">/</span>{{ theme }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- More work: a mosaic of the other case studies -->
    <section id="more-work" data-ruler="More work" class="theme-night" aria-labelledby="more-work-title">
      <div class="wrap py-[clamp(2.5rem,7svh,5rem)]">
        <div class="flex flex-wrap items-end justify-between gap-x-gutter gap-y-3">
          <h2 id="more-work-title" class="h2">More work</h2>
          <NuxtLink class="label text-ink-2 no-underline hover:text-accent" to="/work">All case studies <span aria-hidden="true">→</span></NuxtLink>
        </div>
        <HomeWorkMosaic class="mt-[clamp(1.25rem,3svh,2rem)]" :items="more" />
      </div>
    </section>

    <!-- 04 · What I lead: six capabilities, one system -->
    <section id="capabilities" data-ruler="Capabilities" class="theme-navy relative isolate overflow-hidden" aria-labelledby="capabilities-title">
      <div class="wrap py-section">
        <div class="flex flex-wrap items-end justify-between gap-x-gutter gap-y-4">
          <h2 id="capabilities-title" class="h2 max-w-[12ch]">Six capabilities. <span class="voice">One system.</span></h2>
          <p class="label max-w-56 text-right max-sm:text-left">Each one points at the evidence behind it</p>
        </div>
        <HomeCapabilityMap class="mt-[clamp(1.5rem,4svh,3rem)]" :items="capabilities" />
      </div>
    </section>

    <!-- 05 · AI in three places: three plates, three diagrams -->
    <section id="ai" data-ruler="AI, three ways" aria-labelledby="ai-title">
      <h2 id="ai-title" class="sr-only">AI shows up in three places</h2>
      <div class="grid grid-cols-1 lg:grid-cols-3">
        <article class="theme-racing flex flex-col px-gutter py-section-tight lg:min-h-[min(34rem,calc(100svh-8.5rem))]">
          <p class="font-display text-[clamp(4rem,3rem+5vw,8rem)] leading-[0.8] font-semibold tracking-[-0.04em] text-lime">1</p>
          <h3 class="h3 mt-5">AI as an interface</h3>
          <p class="mt-3 max-w-88 text-small text-ink-2">{{ dimensions[0]!.line }}</p>
          <!-- A sentence becomes structure -->
          <AiDiagram class="mt-auto pt-6" kind="interface" />
        </article>

        <article class="theme-night flex flex-col px-gutter py-section-tight lg:min-h-[min(34rem,calc(100svh-8.5rem))]">
          <p class="font-display text-[clamp(4rem,3rem+5vw,8rem)] leading-[0.8] font-semibold tracking-[-0.04em] text-signal">2</p>
          <h3 class="h3 mt-5">AI as a product capability</h3>
          <p class="mt-3 max-w-88 text-small text-ink-2">{{ dimensions[1]!.line }}</p>
          <!-- A model's answer passes three gates before it is kept -->
          <AiDiagram class="mt-auto pt-6" kind="capability" />
        </article>

        <article class="theme-wine flex flex-col px-gutter py-section-tight lg:min-h-[min(34rem,calc(100svh-8.5rem))]">
          <p class="font-display text-[clamp(4rem,3rem+5vw,8rem)] leading-[0.8] font-semibold tracking-[-0.04em] text-signal">3</p>
          <h3 class="h3 mt-5">AI as a workforce multiplier</h3>
          <p class="mt-3 max-w-88 text-small text-ink-2">{{ dimensions[2]!.line }}</p>
          <!-- One person, parallel lanes, one gate -->
          <AiDiagram class="mt-auto pt-6" kind="workforce" />
        </article>
      </div>
      <div class="theme-pine">
        <p class="wrap py-4 text-right"><NuxtLink class="arrow-link" to="/ai">How I work with AI</NuxtLink></p>
      </div>
    </section>
  </div>
</template>
