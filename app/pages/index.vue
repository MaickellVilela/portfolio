<script setup lang="ts">
import { site } from '~/data/site'
import { caseStudies } from '~/data/work'

const now = caseStudies.find((item) => item.slug === 'now')!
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
    evidence: 'A degree in software engineering and a decade of shipping frontend and native code.',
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
    <section class="theme-pine relative isolate flex min-h-[min(100svh,62rem)] flex-col overflow-hidden" aria-labelledby="hero-title">
      <div class="absolute inset-0 -z-10">
        <HomeTerrainCanvas />
      </div>

      <div class="wrap flex flex-1 flex-col pt-[clamp(2rem,1rem+4vw,5rem)] pb-[clamp(1.5rem,1rem+2vw,3rem)]">
        <div class="flex items-start justify-between gap-6">
          <p class="label text-ink-2">{{ site.role }}</p>
          <p class="label hidden text-right sm:block">Joinville, Brazil<br>26.30° S 48.85° W</p>
        </div>

        <h1 id="hero-title" class="mega mt-[clamp(1.5rem,1rem+3vw,4rem)] max-w-[11ch]">
          I turn complex problems into <span class="voice text-lime">coherent</span> products.
        </h1>

        <div class="mt-auto grid grid-cols-1 items-end gap-x-gutter gap-y-6 pt-[clamp(8rem,6rem+12vw,18rem)] md:grid-cols-12">
          <p class="text-lead text-ink md:col-span-6 lg:col-span-5">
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
    <section class="theme-leather overflow-hidden" aria-labelledby="person-title">
      <div class="wrap py-section">
        <h2 id="person-title" class="display max-w-[14ch]">
          Designer, engineer, founder. <span class="voice">In that order.</span>
        </h2>

        <div class="mt-[clamp(3rem,2rem+4vw,6rem)] grid grid-cols-1 items-end gap-x-gutter gap-y-14 lg:grid-cols-12">
          <figure class="mx-auto w-[min(74vw,20rem)] lg:col-span-4 lg:mx-0 lg:w-full lg:max-w-88 lg:pl-5">
            <div class="relative">
              <div class="absolute -top-5 -left-5 h-3/5 w-3/5 bg-racing" aria-hidden="true" />
              <div class="absolute -right-3 bottom-8 h-28 w-1.5 bg-lime" aria-hidden="true" />
              <img
                class="relative w-full [filter:contrast(1.08)_saturate(0.82)]"
                :src="`${base}images/maickell-vilela-colour.webp`"
                width="366"
                height="550"
                loading="lazy"
                decoding="async"
                alt="Maickell Vilela, in a dark leather jacket over a white T-shirt."
              >
            </div>
            <figcaption class="label mt-4 text-ink-2">Maickell Vilela · Joinville, Brazil</figcaption>
          </figure>

          <div class="lg:col-span-8 lg:pl-[4%]">
            <p class="lead max-w-136 text-ink">
              I started in graphic design and photography, took a degree in software engineering,
              led a design team, and now lead a product.
            </p>
            <HomeTrajectoryChart class="mt-[clamp(2rem,1.5rem+2vw,3.5rem)]" />
            <p class="mt-8"><NuxtLink class="arrow-link" to="/about">About me</NuxtLink></p>
          </div>
        </div>
      </div>
    </section>

    <!-- 03 · The proof: NOW, in its own colours -->
    <section class="theme-now overflow-hidden" aria-labelledby="featured-title">
      <div class="grid grid-cols-1 lg:grid-cols-12">
        <div class="wrap flex flex-col justify-center py-section-tight lg:col-span-5 lg:max-w-none lg:py-section lg:pr-0 lg:pl-[max(var(--spacing-gutter),calc((100vw-90rem)/2+var(--spacing-gutter)))]">
          <p class="label">Case study · Founder and product lead</p>
          <h2 id="featured-title" class="h2 mt-4">
            <NuxtLink class="text-ink no-underline hover:text-ink" to="/work/now">
              One workout, from whoever wrote it to the watch that runs it.
            </NuxtLink>
          </h2>
          <dl class="mt-9 grid grid-cols-3 gap-x-4 border-t border-rule pt-5">
            <div>
              <dt class="order-2 font-mono text-micro tracking-label text-muted uppercase">Surfaces designed</dt>
              <dd class="font-display text-[clamp(3rem,2rem+4vw,5.5rem)] leading-none font-bold tracking-[-0.015em] [font-stretch:75%]">7</dd>
            </div>
            <div>
              <dt class="font-mono text-micro tracking-label text-muted uppercase">Decisions on record</dt>
              <dd class="font-display text-[clamp(3rem,2rem+4vw,5.5rem)] leading-none font-bold tracking-[-0.015em] [font-stretch:75%]">15</dd>
            </div>
            <div>
              <dt class="font-mono text-micro tracking-label text-muted uppercase">Person, directing AI agents</dt>
              <dd class="font-display text-[clamp(3rem,2rem+4vw,5.5rem)] leading-none font-bold tracking-[-0.015em] [font-stretch:75%]">1</dd>
            </div>
          </dl>
          <p class="mt-6 text-small text-muted">
            iPhone, Apple Watch and Garmin apps published. Stabilisation in progress.
          </p>
          <p class="mt-8"><NuxtLink class="arrow-link" to="/work/now">Read the case study</NuxtLink></p>
        </div>

        <div class="flex items-center lg:col-span-7">
          <img
            class="w-full"
            :src="asset('now-share.webp')"
            width="1200"
            height="630"
            loading="lazy"
            decoding="async"
            alt="The NOW mark beside a Garmin watch and an Apple Watch, each showing today’s workout."
          >
        </div>
      </div>

      <!-- Product strip -->
      <div class="grid grid-cols-3 gap-px border-t border-rule bg-rule">
        <div v-for="shot in shots" :key="shot.file" class="h-[clamp(11rem,8rem+22vw,27rem)] overflow-hidden bg-now-ink px-[8%] pt-[clamp(1rem,0.5rem+2vw,2.5rem)]">
          <img class="mx-auto w-full max-w-72" :src="asset(shot.file)" width="720" height="1566" loading="lazy" decoding="async" :alt="shot.alt">
        </div>
      </div>
    </section>

    <!-- 04 · What I lead: six capabilities, one system -->
    <section class="theme-navy" aria-labelledby="capabilities-title">
      <div class="wrap py-section">
        <div class="flex flex-wrap items-end justify-between gap-x-gutter gap-y-4">
          <h2 id="capabilities-title" class="h2 max-w-[12ch]">Six capabilities. <span class="voice">One system.</span></h2>
          <p class="label max-w-56 text-right max-sm:text-left">Each one points at the evidence behind it</p>
        </div>
        <HomeCapabilityMap class="mt-[clamp(3rem,2rem+4vw,6rem)]" :items="capabilities" />
      </div>
    </section>

    <!-- 05 · AI in three places: three plates, three diagrams -->
    <section aria-labelledby="ai-title">
      <h2 id="ai-title" class="sr-only">AI shows up in three places</h2>
      <div class="grid grid-cols-1 lg:grid-cols-3">
        <article class="theme-racing flex flex-col px-gutter py-section-tight lg:min-h-[38rem]">
          <p class="font-display text-[clamp(4rem,3rem+5vw,8rem)] leading-[0.8] font-bold tracking-[-0.02em] text-lime [font-stretch:75%]">1</p>
          <h3 class="h3 mt-5">AI as an interface</h3>
          <p class="mt-3 max-w-88 text-small text-ink-2">{{ dimensions[0]!.line }}</p>
          <!-- A sentence becomes structure -->
          <svg class="mt-auto w-full pt-10" viewBox="0 0 320 132" role="img" aria-label="A spoken sentence on top turns into a row of structured blocks below.">
            <rect x="0" y="0" width="230" height="40" rx="20" fill="var(--paper-2)" />
            <text x="18" y="25" font-family="var(--font-mono)" font-size="11" fill="var(--ink)">“six times 400 m hard…”</text>
            <path d="M40 46 v20" stroke="var(--color-lime)" stroke-width="5" />
            <path d="M30 60 l10 12 l10 -12 z" fill="var(--color-lime)" />
            <g>
              <rect x="0" y="92" width="52" height="40" fill="var(--muted)" />
              <rect v-for="n in 6" :key="n" :x="58 + (n - 1) * 34" y="80" width="18" height="52" fill="var(--color-lime)" />
              <rect v-for="n in 5" :key="`r${n}`" :x="78 + (n - 1) * 34" y="112" width="12" height="20" fill="var(--muted)" />
              <rect x="262" y="100" width="58" height="32" fill="var(--muted)" />
            </g>
          </svg>
        </article>

        <article class="theme-night flex flex-col px-gutter py-section-tight lg:min-h-[38rem]">
          <p class="font-display text-[clamp(4rem,3rem+5vw,8rem)] leading-[0.8] font-bold tracking-[-0.02em] text-signal [font-stretch:75%]">2</p>
          <h3 class="h3 mt-5">AI as a product capability</h3>
          <p class="mt-3 max-w-88 text-small text-ink-2">{{ dimensions[1]!.line }}</p>
          <!-- A model's answer passes three gates before it is kept -->
          <svg class="mt-auto w-full pt-10" viewBox="0 0 320 132" role="img" aria-label="A model’s answer passes three gates, schema, parser and contract, before it is saved.">
            <circle cx="26" cy="66" r="26" fill="var(--color-signal)" />
            <text x="26" y="70" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="600" fill="#160a03">MODEL</text>
            <rect x="52" y="60" width="216" height="12" fill="var(--rule)" />
            <g v-for="(gate, index) in ['SCHEMA', 'PARSER', 'CONTRACT']" :key="gate">
              <rect :x="92 + index * 62" y="18" width="16" height="96" fill="var(--ink)" />
              <text :x="100 + index * 62" y="130" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--muted)">{{ gate }}</text>
            </g>
            <rect x="276" y="44" width="44" height="44" fill="var(--color-emerald)" />
            <path d="M287 66 l8 8 l14 -16" fill="none" stroke="#07140f" stroke-width="5" />
          </svg>
        </article>

        <article class="theme-wine flex flex-col px-gutter py-section-tight lg:min-h-[38rem]">
          <p class="font-display text-[clamp(4rem,3rem+5vw,8rem)] leading-[0.8] font-bold tracking-[-0.02em] text-signal [font-stretch:75%]">3</p>
          <h3 class="h3 mt-5">AI as a workforce multiplier</h3>
          <p class="mt-3 max-w-88 text-small text-ink-2">{{ dimensions[2]!.line }}</p>
          <!-- One person, parallel lanes, one gate -->
          <svg class="mt-auto w-full pt-10" viewBox="0 0 320 132" role="img" aria-label="One person directs five parallel lanes of agents, and their work returns through one gate.">
            <circle cx="20" cy="66" r="20" fill="var(--ink)" />
            <g v-for="n in 5" :key="n">
              <rect x="64" :y="6 + (n - 1) * 26" width="170" height="16" :fill="n === 3 ? 'var(--color-signal)' : 'var(--paper-2)'" />
              <rect :x="64 + [120, 60, 150, 90, 30][n - 1]!" :y="6 + (n - 1) * 26" width="20" height="16" fill="var(--color-lime)" />
            </g>
            <rect x="250" y="0" width="14" height="132" fill="var(--ink)" />
            <circle cx="300" cy="66" r="20" fill="var(--ink)" />
            <rect x="40" y="62" width="24" height="8" fill="var(--ink)" />
            <rect x="264" y="62" width="16" height="8" fill="var(--ink)" />
          </svg>
        </article>
      </div>
      <div class="theme-pine">
        <p class="wrap py-6 text-right"><NuxtLink class="arrow-link" to="/ai">How I work with AI</NuxtLink></p>
      </div>
    </section>
  </div>
</template>
