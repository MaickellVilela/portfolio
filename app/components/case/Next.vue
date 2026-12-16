<script setup lang="ts">
// The end of a case study: one way forward, to the next case, on its ground.
import { caseStudies } from '~/data/work'

const props = defineProps<{ after: string }>()
const published = caseStudies.filter((item) => item.published)
const next = published[(published.findIndex((item) => item.slug === props.after) + 1) % published.length]!
const base = useRuntimeConfig().app.baseURL
</script>

<template>
  <nav :class="next.theme" class="print:hidden" aria-label="Next case study">
    <NuxtLink class="group block text-ink no-underline hover:text-ink" :to="`/work/${next.slug}`">
      <div class="wrap grid grid-cols-1 items-center gap-x-gutter gap-y-8 py-section-tight lg:grid-cols-12">
        <div class="lg:col-span-6">
          <p class="label">Next case study</p>
          <p class="h2 mt-4 max-w-[16ch]">{{ next.subtitle }}</p>
          <p class="mt-4 text-ink-2">{{ next.title }} · {{ next.role }}</p>
          <p class="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full border border-ink px-6 font-semibold transition-colors group-hover:bg-ink group-hover:text-paper">
            Read it <span aria-hidden="true">→</span>
          </p>
        </div>
        <img
          class="w-full rounded-xl lg:col-span-6"
          :src="`${base}work/${next.slug}/${next.cover.file}`"
          :width="next.cover.width"
          :height="next.cover.height"
          loading="lazy"
          alt=""
        >
      </div>
    </NuxtLink>
  </nav>
</template>
