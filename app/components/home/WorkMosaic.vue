<script setup lang="ts">
import type { CaseStudy } from '~/data/work'

// A mosaic of case covers. Each tile names its project on hover or focus;
// where there is no hover (touch), the name is always shown.
defineProps<{ items: CaseStudy[] }>()

const base = useRuntimeConfig().app.baseURL
const asset = (slug: string, file: string) => `${base}work/${slug}/${file}`
// First row: one wide and one narrow tile; the rest in thirds.
const span = (i: number) => (i === 0 ? 'lg:col-span-7' : i === 1 ? 'lg:col-span-5 lg:aspect-auto' : 'lg:col-span-4')
// On touch the name sits under the picture instead of over it.
const picture = (i: number) => (i === 1 ? 'touch:lg:aspect-auto touch:lg:min-h-0 touch:lg:flex-1' : '')
</script>

<template>
  <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
    <li v-for="(item, i) in items" :key="item.slug" class="aspect-video touch:aspect-auto" :class="[span(i), i === 0 && 'sm:max-lg:col-span-2']">
      <NuxtLink
        class="group relative block h-full overflow-hidden rounded-xl bg-paper-2 no-underline touch:flex touch:flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
        :to="`/work/${item.slug}`"
      >
        <img
          class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 touch:static touch:aspect-video touch:h-auto"
          :class="picture(i)"
          :src="asset(item.slug, item.cover.file)"
          :width="item.cover.width"
          :height="item.cover.height"
          alt=""
          loading="lazy"
          decoding="async"
        >
        <span
          class="absolute inset-x-0 bottom-0 flex translate-y-full items-baseline justify-between gap-4 bg-paper px-5 py-3.5 transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none touch:static touch:translate-y-0 touch:bg-paper-2"
        >
          <span class="min-w-0">
            <span class="block font-semibold text-ink">{{ item.title }}</span>
            <span class="block truncate text-small text-ink-2">{{ item.subtitle }}</span>
          </span>
          <span class="shrink-0 text-accent" aria-hidden="true">→</span>
        </span>
      </NuxtLink>
    </li>
  </ul>
</template>
