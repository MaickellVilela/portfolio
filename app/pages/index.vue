<script setup lang="ts">
import { site } from '~/data/site'
import { caseStudies } from '~/data/work'

const now = caseStudies.find((item) => item.slug === 'now')!
const asset = (file: string) => `${useRuntimeConfig().app.baseURL}work/now/${file}`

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
    <section class="wrap pt-[clamp(3.5rem,2rem+8vw,9rem)] pb-[clamp(3rem,2rem+5vw,6.5rem)]" aria-labelledby="hero-title">
      <p class="label">{{ site.role }}</p>
      <h1 id="hero-title" class="display mt-[clamp(1.25rem,1rem+1vw,2rem)] max-w-[13ch]">
        I turn complex problems into <em class="font-[340] italic">coherent</em> products.
      </h1>
      <div class="mt-[clamp(2rem,1.5rem+3vw,4.5rem)] grid grid-cols-1 items-end gap-x-gutter gap-y-8 lg:grid-cols-12">
        <p class="lead lg:col-span-7">
          I work where strategy, human experience, engineering and AI have to be decided together.
          Eighteen years of designing, researching, building and leading teams are what let me do
          that with my hands still on the work.
        </p>
        <div class="flex flex-wrap items-center gap-x-7 gap-y-4 lg:col-span-4 lg:col-start-9">
          <NuxtLink class="button" to="/work/now">Read the NOW case study</NuxtLink>
          <NuxtLink class="arrow-link" to="/resume">Resume</NuxtLink>
          <NuxtLink class="arrow-link" to="/contact">Contact</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Featured case, on the product's own ground -->
    <section class="theme-now py-[clamp(3rem,2rem+5vw,6.5rem)]" aria-labelledby="feature-title">
      <div class="wrap grid grid-cols-1 items-center gap-x-gutter gap-y-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <p class="label">Case study · {{ now.role }}</p>
          <h2 id="feature-title" class="h2 mt-4">
            <NuxtLink class="no-underline hover:underline hover:decoration-2" to="/work/now">
              {{ now.title }}: {{ now.subtitle.toLowerCase() }}
            </NuxtLink>
          </h2>
          <p class="mt-5 max-w-136 text-ink-2">{{ now.deck }}</p>
          <dl class="meta mt-7 mb-8">
            <div><dt>Surfaces</dt><dd>Web, iPhone, Android, Apple Watch, Garmin, trainer workspace, AI assistants</dd></div>
            <div><dt>Team</dt><dd>One person directing AI coding agents</dd></div>
            <div><dt>Status</dt><dd>iPhone, Apple Watch and Garmin apps published. Stabilisation in progress.</dd></div>
          </dl>
          <NuxtLink class="arrow-link" to="/work/now">Read the case study</NuxtLink>
        </div>
        <div class="lg:col-span-7">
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
    </section>

    <!-- Capabilities as an index with evidence, not as skill cards -->
    <section class="wrap py-section" aria-labelledby="lead-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-8 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="label">What I lead</p>
          <h2 id="lead-title" class="h2 mt-4 max-w-[14ch]">Six capabilities, each with something to show for it.</h2>
        </div>
        <ol class="border-t border-ink lg:col-span-8">
          <li
            v-for="(item, i) in capabilities"
            :key="item.name"
            class="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 border-b border-rule py-6"
          >
            <span class="pt-2.5 font-mono text-micro text-muted">{{ String(i + 1).padStart(2, '0') }}</span>
            <div class="grid gap-1.5">
              <h3 class="h3">{{ item.name }}</h3>
              <p class="max-w-152 text-ink-2">{{ item.line }}</p>
              <p class="text-small"><NuxtLink :to="item.to">{{ item.evidence }}</NuxtLink></p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- AI, three ways -->
    <section class="wrap border-t border-ink py-section-tight" aria-labelledby="ai-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-8 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="label">AI &amp; Product</p>
          <h2 id="ai-title" class="h2 mt-4 max-w-[14ch]">AI runs through the work in three ways.</h2>
          <NuxtLink class="arrow-link mt-7" to="/ai">How I work with AI</NuxtLink>
        </div>
        <ul class="grid gap-x-gutter gap-y-8 md:grid-cols-3 lg:col-span-8">
          <li v-for="item in dimensions" :key="item.name">
            <h3 class="h3">{{ item.name }}</h3>
            <p class="mt-2.5 text-small leading-relaxed text-ink-2">{{ item.line }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Trajectory in brief -->
    <section class="wrap border-t border-ink py-section-tight" aria-labelledby="path-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-8 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="label">Trajectory</p>
          <h2 id="path-title" class="h2 mt-4 max-w-[14ch]">From the interface outward.</h2>
        </div>
        <div class="lg:col-span-8">
          <p class="lead max-w-measure">
            I started in graphic and web design in 2008, moved into research and product design,
            took a degree in software engineering, led a design team, and built products in
            telecom, health, real estate, energy and analytics. Founding NOW put all of it under
            one responsibility.
          </p>
          <div class="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <NuxtLink class="arrow-link" to="/about">About me</NuxtLink>
            <NuxtLink class="arrow-link" to="/work">Selected work and history</NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
