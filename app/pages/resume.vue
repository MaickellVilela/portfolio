<script setup lang="ts">
import { careerYears } from '~/data/site'

const years = careerYears()
import { site } from '~/data/site'
import { education, experience } from '~/data/work'

usePageSeo({
  title: 'Resume',
  description:
    `Resume of Maickell Vilela: founder and product lead of NOW, with ${years.word} years in product design, research, engineering and design leadership.`,
  path: '/resume',
  type: 'profile',
})

const strengths = [
  'Product strategy and scope: defining the first job of a product and what waits.',
  'Ecosystem and systems design across web, native apps, watches and integrations.',
  'AI in products: conversational input, structured generation, evaluation, cost and safety.',
  'AI-enabled delivery: organising coding agents with ownership, hand-backs and limits of autonomy.',
  'Design leadership: research, interaction, brand, design systems, accessibility, building teams.',
  'Engineering fluency: Vue and Nuxt, TypeScript, Swift and SwiftUI, testing, API contracts.',
]

function print() {
  window.print()
}
</script>

<template>
  <div class="theme-bone"><div class="wrap pt-[clamp(3rem,2rem+5vw,7rem)] pb-section print:pt-0 print:pb-0">
    <header class="grid grid-cols-1 gap-x-gutter gap-y-6 lg:grid-cols-12">
      <div class="lg:col-span-8">
        <p class="label print:hidden">Resume</p>
        <h1 class="display mt-5 print:mt-0 print:text-[26pt]">{{ site.name }}</h1>
        <p class="lead mt-4 text-ink">{{ site.role }}</p>
      </div>
      <div class="self-end text-small lg:col-span-4">
        <ul class="grid gap-1">
          <li>{{ site.location }}</li>
          <li><a :href="`mailto:${site.email}`">{{ site.email }}</a></li>
          <li><a :href="site.linkedin" rel="noopener">linkedin.com/in/mvilela</a></li>
          <li><a :href="site.github" rel="noopener">github.com/MaickellVilela</a></li>
        </ul>
        <button class="button mt-5 print:hidden" type="button" @click="print">Print or save as PDF</button>
      </div>
    </header>

    <section class="mt-12 grid grid-cols-1 gap-x-gutter gap-y-4 border-t border-ink pt-6 lg:grid-cols-12 print:mt-6" aria-labelledby="summary-title">
      <h2 id="summary-title" class="label lg:col-span-3">Summary</h2>
      <div class="lg:col-span-9">
        <p class="max-w-176 font-display text-lead text-ink print:text-[11pt]">
          Design and product leader with {{ years.word }} years across design, research, engineering and
          team leadership. Founder and product lead of NOW, a connected sports ecosystem designed
          across seven surfaces, built with AI agents under a written system of governance. Previously head
          of design, senior product designer and frontend developer for products in telecom,
          health, energy and enterprise analytics.
        </p>
      </div>
    </section>

    <section class="mt-10 grid grid-cols-1 gap-x-gutter gap-y-4 border-t border-ink pt-6 lg:grid-cols-12 print:mt-6" aria-labelledby="strengths-title">
      <h2 id="strengths-title" class="label lg:col-span-3">Strengths</h2>
      <ul class="grid max-w-176 gap-2 lg:col-span-9">
        <li v-for="item in strengths" :key="item" class="grid grid-cols-[1.25rem_minmax(0,1fr)]">
          <span class="text-muted" aria-hidden="true">—</span><span>{{ item }}</span>
        </li>
      </ul>
    </section>

    <section class="mt-10 grid grid-cols-1 gap-x-gutter gap-y-4 border-t border-ink pt-6 lg:grid-cols-12 print:mt-6" aria-labelledby="experience-title">
      <h2 id="experience-title" class="label lg:col-span-3">Experience</h2>
      <ol class="lg:col-span-9">
        <li
          v-for="job in experience"
          :key="job.organisation + job.period"
          class="grid gap-x-6 gap-y-1 border-b border-rule py-5 first:pt-0 md:grid-cols-[9rem_minmax(0,1fr)] print:break-inside-avoid print:py-3"
        >
          <p class="pt-1 font-mono text-micro uppercase tracking-[0.06em] text-muted">{{ job.period }}</p>
          <div class="max-w-176">
            <h3 class="h3 print:text-[12pt]">{{ job.organisation }}</h3>
            <p class="mt-0.5 font-medium">{{ job.title }}</p>
            <p class="mt-2 text-ink-2">{{ job.summary }}</p>
            <ul v-if="job.points" class="mt-2 grid list-disc gap-1 pl-[1.1em] text-ink-2 marker:text-muted">
              <li v-for="point in job.points" :key="point">{{ point }}</li>
            </ul>
            <p v-if="job.organisation === 'NOW'" class="mt-3 print:hidden">
              <NuxtLink class="arrow-link text-small" to="/work/now">Case study</NuxtLink>
            </p>
          </div>
        </li>
      </ol>
    </section>

    <section class="mt-10 grid grid-cols-1 gap-x-gutter gap-y-4 border-t border-ink pt-6 lg:grid-cols-12 print:mt-6" aria-labelledby="education-title">
      <h2 id="education-title" class="label lg:col-span-3">Education</h2>
      <p class="lg:col-span-9">{{ education }}</p>
    </section>
  </div></div>
</template>
