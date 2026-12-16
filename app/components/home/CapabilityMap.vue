<script setup lang="ts">
// Six capabilities drawn as six routes up the same summit, on a contour map.
// The active one lights its route. On small screens it reads as a list.
// The map runs under the whole section and thins out toward its edges.
defineProps<{
  items: { name: string; line: string; evidence: string; to: string }[]
}>()

const active = ref(-1)
// Where each connection leaves its row: three rows on each side.
const rows = [16.67, 50, 83.33]
// Where it reaches the summit plate.
const ends = [43, 50, 57]
</script>

<template>
  <div class="relative grid grid-cols-1 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,22rem)_minmax(0,1fr)] lg:gap-x-0">
    <!-- Connections -->
    <svg
      class="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        v-for="(item, index) in items"
        :key="item.name"
        :d="index < 3
          ? `M 29 ${rows[index]} C 37 ${rows[index]}, 34 ${ends[index]}, 41.5 ${ends[index]}`
          : `M 71 ${rows[index - 3]} C 63 ${rows[index - 3]}, 66 ${ends[index - 3]}, 58.5 ${ends[index - 3]}`"
        fill="none"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        :stroke="active === index ? 'var(--color-lime)' : 'var(--color-signal)'"
        :stroke-width="active === index ? 3 : 1.75"
        :stroke-dasharray="active === index ? undefined : '1 7'"
        class="transition-[stroke] duration-200"
      />
    </svg>

    <ul class="relative grid gap-y-[clamp(1.25rem,3.5svh,2rem)] lg:order-1 lg:grid-rows-3 lg:pr-[22%]">
      <li
        v-for="(item, index) in items.slice(0, 3)"
        :key="item.name"
        class="flex flex-col justify-center lg:text-right relative isolate before:pointer-events-none before:absolute before:-inset-x-7 before:-inset-y-4 before:-z-10 before:rounded-[2rem] before:bg-paper before:opacity-0 before:blur-[14px] before:transition-opacity before:duration-200"
        :class="{ 'before:opacity-100': active === index }"
        @pointerenter="active = index"
        @pointerleave="active = -1"
        @focusin="active = index"
        @focusout="active = -1"
      >
        <p class="font-mono text-micro text-accent">0{{ index + 1 }}</p>
        <h3 class="h3 mt-1" :class="{ 'text-lime': active === index }">{{ item.name }}</h3>
        <p class="mt-2 text-small text-ink-2">{{ item.line }}</p>
        <NuxtLink class="mt-2 inline-block text-small text-muted" :to="item.to">{{ item.evidence }}</NuxtLink>
      </li>
    </ul>

    <!-- The result every capability serves -->
    <div class="relative order-first flex items-center justify-center lg:order-2">
      <TerrainContours
        class="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[640%] max-w-none -translate-x-1/2 -translate-y-1/2 text-emerald/45 max-lg:w-[500%]"
        :seed="7"
        :rings="32"
        :inner="74"
        :step="15"
        fade
        fit
      />
      <div class="relative flex aspect-square w-[min(72vw,20rem)] flex-col items-center justify-center text-center lg:w-full">
        <svg class="h-3 w-3.5 text-signal" viewBox="0 0 14 12" fill="currentColor" aria-hidden="true"><path d="M7 0l7 12H0z" /></svg>
        <p class="mt-3 font-mono text-micro tracking-label text-ink-2 uppercase">The summit</p>
        <p class="mt-2 font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.02] font-semibold tracking-[-0.028em]">
          A product<br>that agrees<br>with itself
        </p>
      </div>
    </div>

    <ul class="relative grid gap-y-[clamp(1.25rem,3.5svh,2rem)] lg:order-3 lg:grid-rows-3 lg:pl-[22%]">
      <li
        v-for="(item, index) in items.slice(3)"
        :key="item.name"
        class="flex flex-col justify-center relative isolate before:pointer-events-none before:absolute before:-inset-x-7 before:-inset-y-4 before:-z-10 before:rounded-[2rem] before:bg-paper before:opacity-0 before:blur-[14px] before:transition-opacity before:duration-200"
        :class="{ 'before:opacity-100': active === index + 3 }"
        @pointerenter="active = index + 3"
        @pointerleave="active = -1"
        @focusin="active = index + 3"
        @focusout="active = -1"
      >
        <p class="font-mono text-micro text-accent">0{{ index + 4 }}</p>
        <h3 class="h3 mt-1" :class="{ 'text-lime': active === index + 3 }">{{ item.name }}</h3>
        <p class="mt-2 text-small text-ink-2">{{ item.line }}</p>
        <NuxtLink class="mt-2 inline-block text-small text-muted" :to="item.to">{{ item.evidence }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>
