<script setup lang="ts">
import { site } from '~/data/site'
import { caseStudies } from '~/data/work'

const now = caseStudies.find((item) => item.slug === 'now')!

const iqFacts = [
  { value: '4', label: '3D scenes built by hand' },
  { value: '14', label: 'pages of brand guidelines' },
  { value: '10', label: 'lists on one table layer' },
]
const base = useRuntimeConfig().app.baseURL
const asset = (file: string) => `${base}work/now/${file}`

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
        knowsAbout: ['Product leadership', 'Product design', 'Design systems', 'AI products', 'Software engineering'],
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

        <h1 id="hero-title" class="mega mt-[clamp(1rem,min(1rem+3vw,5svh),4rem)] max-w-[11ch] text-[clamp(2.25rem,min(1.1rem+7vw,13.5svh),9rem)] [@media(max-height:40rem)_and_(min-width:48rem)]:max-w-[22ch] [@media(max-height:28rem)_and_(min-width:40rem)]:max-w-[26ch] [@media(max-height:28rem)_and_(min-width:40rem)]:text-[clamp(1.75rem,9.5svh,3rem)]">
          I turn complex problems into <span class="voice text-lime">coherent</span> products.
        </h1>

        <div class="grid grid-cols-1 items-end gap-x-gutter gap-y-5 max-md:mt-6 md:mt-auto md:grid-cols-12 md:pt-[clamp(1.5rem,6svh,4rem)]">
          <p class="text-lead text-ink md:col-span-6 lg:col-span-5 [@media(max-height:28rem)]:text-body">
            Strategy, human experience, engineering and AI, decided together.
            Eighteen years in, with my hands still on the work.
          </p>
          <div class="flex flex-wrap items-center gap-x-7 gap-y-3 md:col-span-6 md:justify-end lg:col-span-7">
            <NuxtLink class="button" to="/work/now">See NOW, the case study</NuxtLink>
            <NuxtLink class="arrow-link" to="/contact">Contact</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 02 · The person: portrait and eighteen years on one scale -->
    <section id="about" data-ruler="About" class="theme-racing overflow-hidden" aria-labelledby="person-title">
      <div class="wrap py-section">
        <h2 id="person-title" class="display max-w-[14ch]">
          Designer, engineer, founder. <span class="voice">In that order.</span>
        </h2>

        <div class="mt-[clamp(3rem,2rem+4vw,6rem)] grid grid-cols-1 items-end gap-x-gutter gap-y-14 lg:grid-cols-12">
          <figure class="mx-auto w-[min(74vw,20rem)] lg:col-span-4 lg:mx-0 lg:w-full lg:max-w-88 lg:pl-5">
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

          <div class="lg:col-span-8 lg:pl-[4%]">
            <p class="lead max-w-136 text-ink">
              I started in graphic design and photography, studied software engineering,
              led a design team, and now lead a product.
            </p>
            <HomeTrajectoryChart class="mt-[clamp(2rem,1.5rem+2vw,3.5rem)]" />
            <p class="mt-8"><NuxtLink class="arrow-link" to="/about">About me</NuxtLink></p>
          </div>
        </div>
      </div>
    </section>

    <!-- 03 · The proof: NOW, in its own colours -->
    <!-- NOW takes the section over: its own ground, mark and lime -->
    <section id="now" data-ruler="NOW, case study" class="theme-now overflow-hidden" aria-labelledby="featured-title">
      <div class="wrap pt-[clamp(2.5rem,2rem+3vw,5rem)]">
        <div class="flex flex-wrap justify-between gap-x-8 gap-y-1 border-b border-rule pb-4">
          <p class="label">Case study 01</p>
          <p class="label">Founder and product lead · building since 2024</p>
        </div>

        <div class="grid grid-cols-1 gap-x-gutter lg:grid-cols-12">
          <div class="py-[clamp(2.5rem,2rem+3vw,5rem)] lg:col-span-5">
            <img class="w-[min(78%,24rem)]" :src="asset('now-logo-two-tone-dark.svg')" width="873" height="207" alt="NOW">
            <h2 id="featured-title" class="h2 mt-7">
              <NuxtLink class="text-ink no-underline hover:text-ink" to="/work/now">Building a connected sports ecosystem</NuxtLink>
            </h2>
            <p class="lead mt-6 max-w-[26ch] text-ink-2">A training session, carried from whoever wrote it to the watch that runs it.</p>
            <dl class="mt-9 grid grid-cols-3 gap-x-4 border-t border-rule pt-5">
              <div class="flex flex-col-reverse justify-end">
                <dt class="mt-1 text-small text-muted">surfaces designed</dt>
                <dd class="font-display text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none font-semibold tracking-[-0.04em]">7</dd>
              </div>
              <div class="flex flex-col-reverse justify-end">
                <dt class="mt-1 text-small text-muted">decisions on record</dt>
                <dd class="font-display text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none font-semibold tracking-[-0.04em]">13</dd>
              </div>
              <div class="flex flex-col-reverse justify-end">
                <dt class="mt-1 text-small text-muted">person directing AI agents</dt>
                <dd class="font-display text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none font-semibold tracking-[-0.04em]">1</dd>
              </div>
            </dl>
            <p class="mt-7 flex items-baseline gap-3 text-small text-ink-2">
              <span class="inline-block h-2 w-2 shrink-0 rounded-full bg-[#a8f41b]" aria-hidden="true" />
              iPhone, Apple Watch and Garmin apps published. Stabilisation in progress.
            </p>
            <p class="mt-8">
              <NuxtLink
                class="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#a8f41b] px-6 font-semibold text-[#0b0b0c] no-underline transition-colors hover:bg-white hover:text-[#0b0b0c]"
                to="/work/now"
              >Read the case study <span aria-hidden="true">→</span></NuxtLink>
            </p>
          </div>

          <CasePhoneStage
            class="lg:col-span-7 lg:self-stretch"
            layout="stagger"
            :shots="shots.map((shot) => ({ src: asset(shot.file), alt: shot.alt }))"
          />
        </div>

        <div class="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-rule py-4 font-mono text-micro text-muted">
          <p>Web · iPhone · Android · Apple Watch · Garmin · NOW Studio · AI assistants</p>
          <p>iPhone app, App Store screenshots, sample data</p>
        </div>
      </div>
    </section>

    <!-- insetIQ takes its own section: its lilac ground, its floor, one of its scenes -->
    <section id="insetiq" data-ruler="insetIQ, case study" class="theme-iq relative isolate overflow-hidden" aria-labelledby="insetiq-title">
      <IqIsoGrid class="-z-10 text-[#5d74c9]" />
      <div class="wrap pt-[clamp(2.5rem,2rem+3vw,5rem)]">
        <div class="flex flex-wrap justify-between gap-x-8 gap-y-1 border-b border-rule pb-4">
          <p class="label">Case study 02</p>
          <p class="label">Art direction, brand and interface · 2025 to 2026</p>
        </div>

        <div class="grid grid-cols-1 items-center gap-x-gutter lg:grid-cols-12">
          <div class="order-last pb-[clamp(2.5rem,2rem+3vw,5rem)] lg:order-none lg:col-span-6 lg:py-[clamp(2.5rem,2rem+3vw,5rem)]">
            <IqLogo class="w-[min(60%,14rem)]" />
            <h2 id="insetiq-title" class="h2 mt-7">
              <NuxtLink class="text-ink no-underline hover:text-ink" to="/work/insetiq">A registry you can picture</NuxtLink>
            </h2>
            <p class="lead mt-6 max-w-[30ch] text-ink-2">One person directing, many tools executing: 3D by hand, images and code with AI.</p>
            <dl class="mt-9 grid grid-cols-3 gap-x-4 border-t border-rule pt-5">
              <div v-for="fact in iqFacts" :key="fact.label" class="flex flex-col-reverse justify-end">
                <dt class="mt-1 text-small text-muted">{{ fact.label }}</dt>
                <dd class="font-display text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none font-semibold tracking-[-0.04em]">{{ fact.value }}</dd>
              </div>
            </dl>
            <p class="mt-8">
              <NuxtLink
                class="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#02559b] px-6 font-semibold text-white no-underline transition-colors hover:bg-[#1b2233] hover:text-white"
                to="/work/insetiq"
              >Read the case study <span aria-hidden="true">→</span></NuxtLink>
            </p>
          </div>
          <IqLoopVideo
            class="lg:col-span-6"
            :zoom="1.3"
            :src="`${base}work/insetiq/hub.mp4`"
            :poster="`${base}work/insetiq/hub-poster.webp`"
            label="Many small blue, orange and glass blocks rising and settling into a single cube."
          />
        </div>
      </div>
    </section>

    <!-- 04 · What I lead: six capabilities, one system -->
    <section id="capabilities" data-ruler="Capabilities" class="theme-navy relative isolate overflow-hidden" aria-labelledby="capabilities-title">
      <div class="wrap py-section">
        <div class="flex flex-wrap items-end justify-between gap-x-gutter gap-y-4">
          <h2 id="capabilities-title" class="h2 max-w-[12ch]">Six capabilities. <span class="voice">One system.</span></h2>
          <p class="label max-w-56 text-right max-sm:text-left">Each one points at the evidence behind it</p>
        </div>
        <HomeCapabilityMap class="mt-[clamp(3rem,2rem+4vw,6rem)]" :items="capabilities" />
      </div>
    </section>

    <!-- 05 · AI in three places: three plates, three diagrams -->
    <section id="ai" data-ruler="AI, three ways" aria-labelledby="ai-title">
      <h2 id="ai-title" class="sr-only">AI shows up in three places</h2>
      <div class="grid grid-cols-1 lg:grid-cols-3">
        <article class="theme-racing flex flex-col px-gutter py-section-tight lg:min-h-[38rem]">
          <p class="font-display text-[clamp(4rem,3rem+5vw,8rem)] leading-[0.8] font-semibold tracking-[-0.04em] text-lime">1</p>
          <h3 class="h3 mt-5">AI as an interface</h3>
          <p class="mt-3 max-w-88 text-small text-ink-2">{{ dimensions[0]!.line }}</p>
          <!-- A sentence becomes structure -->
          <AiDiagram class="mt-auto pt-10" kind="interface" />
        </article>

        <article class="theme-night flex flex-col px-gutter py-section-tight lg:min-h-[38rem]">
          <p class="font-display text-[clamp(4rem,3rem+5vw,8rem)] leading-[0.8] font-semibold tracking-[-0.04em] text-signal">2</p>
          <h3 class="h3 mt-5">AI as a product capability</h3>
          <p class="mt-3 max-w-88 text-small text-ink-2">{{ dimensions[1]!.line }}</p>
          <!-- A model's answer passes three gates before it is kept -->
          <AiDiagram class="mt-auto pt-10" kind="capability" />
        </article>

        <article class="theme-wine flex flex-col px-gutter py-section-tight lg:min-h-[38rem]">
          <p class="font-display text-[clamp(4rem,3rem+5vw,8rem)] leading-[0.8] font-semibold tracking-[-0.04em] text-signal">3</p>
          <h3 class="h3 mt-5">AI as a workforce multiplier</h3>
          <p class="mt-3 max-w-88 text-small text-ink-2">{{ dimensions[2]!.line }}</p>
          <!-- One person, parallel lanes, one gate -->
          <AiDiagram class="mt-auto pt-10" kind="workforce" />
        </article>
      </div>
      <div class="theme-pine">
        <p class="wrap py-6 text-right"><NuxtLink class="arrow-link" to="/ai">How I work with AI</NuxtLink></p>
      </div>
    </section>
  </div>
</template>
