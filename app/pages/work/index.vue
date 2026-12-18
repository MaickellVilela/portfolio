<script setup lang="ts">
import { careerYears } from '~/data/site'

const years = careerYears()
import { caseStudies, experience } from '~/data/work'

const published = caseStudies.filter((item) => item.published)
const asset = (slug: string, file: string) => `${useRuntimeConfig().app.baseURL}work/${slug}/${file}`

usePageSeo({
  title: 'Selected work',
  description:
    `Work by Maickell Vilela: case studies on NOW, a connected sports ecosystem, insetIQ, a brand and product interface, and a data source canvas for insightsoftware, with ${years.word} years of history behind them.`,
  path: '/work',
})
</script>

<template>
  <div>
    <PageHead
      label="Selected work"
      title="A few cases in depth, and the history behind them."
      deck="I would rather show a few products thoroughly than ten in thumbnails. Others will follow as their material is cleared for publication."
    />

    <section class="wrap" aria-labelledby="cases-title">
      <h2 id="cases-title" class="label border-t border-ink pt-4">Case studies</h2>
      <article
        v-for="(item, i) in published"
        :key="item.slug"
        class="grid grid-cols-1 gap-x-gutter gap-y-6 border-b border-rule py-10 lg:grid-cols-12 lg:gap-y-8"
      >
        <div class="lg:col-span-5">
          <p class="font-mono text-micro text-muted">{{ String(i + 1).padStart(2, '0') }}</p>
          <h3 class="h2 mt-3">
            <NuxtLink class="no-underline hover:underline hover:decoration-2" :to="`/work/${item.slug}`">
              {{ item.title }}: {{ item.subtitle.charAt(0).toLowerCase() + item.subtitle.slice(1) }}
            </NuxtLink>
          </h3>
          <p class="mt-5 max-w-136 text-ink-2">{{ item.deck }}</p>
          <dl class="meta mt-7 mb-8">
            <div><dt>Role</dt><dd>{{ item.role }}</dd></div>
            <div><dt>Period</dt><dd>{{ item.period }}</dd></div>
            <div><dt>Themes</dt><dd>{{ item.themes.join(' · ') }}</dd></div>
          </dl>
          <NuxtLink class="arrow-link" :to="`/work/${item.slug}`">Read the case study</NuxtLink>
        </div>
        <NuxtLink class="block self-center max-lg:order-first lg:col-span-7" :to="`/work/${item.slug}`" tabindex="-1" aria-hidden="true">
          <img class="w-full rounded-xl" :src="asset(item.slug, item.cover.file)" :width="item.cover.width" :height="item.cover.height" :loading="i === 0 ? 'eager' : 'lazy'" :fetchpriority="i === 0 ? 'high' : undefined" decoding="async" alt="">
        </NuxtLink>
      </article>
    </section>

    <section class="wrap py-section" aria-labelledby="history-title">
      <div class="grid grid-cols-1 gap-x-gutter gap-y-8 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p class="label">History</p>
          <h2 id="history-title" class="h2 mt-4 max-w-[14ch]">Where the experience comes from.</h2>
          <p class="small mt-5 max-w-88">
            The full detail is on the
            <NuxtLink to="/resume">resume</NuxtLink>.
          </p>
        </div>
        <ol class="border-t border-ink lg:col-span-8">
          <li
            v-for="job in experience"
            :key="job.organisation + job.period"
            class="grid gap-x-6 gap-y-1 border-b border-rule py-4 md:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <span class="pt-1 font-mono text-micro uppercase tracking-[0.06em] text-muted">{{ job.period }}</span>
            <div>
              <h3 class="font-display text-title-s">{{ job.organisation }}</h3>
              <p class="text-small text-ink-2">{{ job.title }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>
