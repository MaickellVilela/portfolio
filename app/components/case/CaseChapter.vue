<script setup lang="ts">
// One chapter of a case study: its own ground, a numeral you can see from
// across the room, a one-sentence claim, then the evidence.
withDefaults(defineProps<{
  id: string
  number: string
  title: string
  claim: string
  theme?: string
  total?: number
}>(), { theme: 'theme-pine', total: 12 })
</script>

<template>
  <section :id="id" :class="theme" class="overflow-hidden" :data-ruler="title" :aria-labelledby="`${id}-title`">
    <div class="wrap grid grid-cols-1 gap-x-gutter py-[clamp(4rem,3rem+5vw,8rem)] lg:grid-cols-12">
      <p
        class="font-display text-[clamp(5rem,3rem+9vw,12rem)] leading-[0.78] font-semibold tracking-[-0.04em] text-accent lg:col-span-3"
        aria-hidden="true"
      >
        {{ number }}
      </p>
      <header class="mt-6 lg:col-span-9 lg:mt-0">
        <div class="flex items-end justify-between gap-6">
          <p class="label">Chapter {{ number }} of {{ total }}</p>
          <CaseClimbProfile class="h-9 w-[min(46%,17rem)] text-ink" :total="total" :current="Number(number)" />
        </div>
        <h2 :id="`${id}-title`" class="h2 mt-3">{{ title }}</h2>
        <p class="mt-6 max-w-184 text-[clamp(1.375rem,1.1rem+1.2vw,2rem)] leading-[1.22] text-ink">{{ claim }}</p>
      </header>
      <div class="mt-[clamp(2.5rem,2rem+2vw,4rem)] min-w-0 lg:col-span-9 lg:col-start-4">
        <slot />
      </div>
    </div>
  </section>
</template>
