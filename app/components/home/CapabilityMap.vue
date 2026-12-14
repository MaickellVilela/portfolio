<script setup lang="ts">
// Six capabilities drawn as one system: each feeds the same result. The
// active one lights its connection. On small screens it reads as a list.
defineProps<{
  items: { name: string; line: string; evidence: string; to: string }[]
}>()

const active = ref(-1)
// Where each connection leaves its row: three rows on each side.
const rows = [16.67, 50, 83.33]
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
          ? `M 30 ${rows[index]} C 40 ${rows[index]}, 40 50, 50 50`
          : `M 70 ${rows[index - 3]} C 60 ${rows[index - 3]}, 60 50, 50 50`"
        fill="none"
        vector-effect="non-scaling-stroke"
        :stroke="active === index ? 'var(--color-lime)' : 'var(--rule)'"
        :stroke-width="active === index ? 6 : 3"
        class="transition-[stroke,stroke-width] duration-200"
      />
    </svg>

    <ul class="relative grid gap-y-8 lg:order-1 lg:grid-rows-3 lg:pr-[22%]">
      <li
        v-for="(item, index) in items.slice(0, 3)"
        :key="item.name"
        class="flex flex-col justify-center lg:text-right"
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
      <div class="flex aspect-square w-[min(72vw,20rem)] flex-col items-center justify-center rounded-full bg-emerald text-center text-night shadow-[0_0_0_0.75rem_color-mix(in_srgb,var(--color-emerald)_22%,transparent),0_0_0_2.25rem_color-mix(in_srgb,var(--color-emerald)_9%,transparent)] lg:w-full">
        <p class="font-mono text-micro tracking-label uppercase">The result</p>
        <p class="mt-1 font-display text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] leading-[0.92] font-bold tracking-[-0.01em] [font-stretch:78%]">
          A product<br>that agrees<br>with itself
        </p>
      </div>
    </div>

    <ul class="relative grid gap-y-8 lg:order-3 lg:grid-rows-3 lg:pl-[22%]">
      <li
        v-for="(item, index) in items.slice(3)"
        :key="item.name"
        class="flex flex-col justify-center"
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
