<script setup lang="ts">
// Eighteen years on one scale. Each bar is a discipline practised in those
// years, taken from the roles listed on the resume.
const FROM = 2008
const TO = 2027 // right edge: the end of 2026

const tracks = [
  { name: 'Graphic and web design, photography', colour: '#b08a5e', spans: [{ from: 2008, to: 2017, label: '2008 to 2016' }] },
  { name: 'Product design and research', colour: 'var(--color-emerald)', spans: [{ from: 2016, to: 2027, label: '2016 to today' }] },
  {
    name: 'Design leadership',
    colour: 'var(--color-violet)',
    spans: [
      { from: 2016, to: 2018.6, label: '2016 to 2018, coordinating a design team' },
      { from: 2019, to: 2021, label: '2019 to 2020, head of design' },
    ],
  },
  { name: 'Frontend engineering', colour: 'var(--color-jade)', spans: [{ from: 2018, to: 2027, label: '2018 to today' }] },
  {
    name: 'AI products',
    colour: 'var(--color-lime)',
    spans: [
      { from: 2018, to: 2019, label: '2018, a chatbot to validate features' },
      { from: 2024, to: 2025, label: '2024, a conversational interface' },
      { from: 2026, to: 2027, label: '2026, NOW' },
    ],
  },
  { name: 'Founder and product lead', colour: 'var(--color-signal)', spans: [{ from: 2026, to: 2027, label: '2026 to today' }] },
]

const ticks = [2008, 2012, 2016, 2020, 2024]
const position = (year: number) => `${((year - FROM) / (TO - FROM)) * 100}%`
const span = (from: number, to: number) => ({ left: position(from), width: `${((to - from) / (TO - FROM)) * 100}%` })
</script>

<template>
  <figure aria-labelledby="trajectory-caption">
    <div class="relative">
      <!-- Year scale -->
      <div class="relative h-7 border-b border-rule" aria-hidden="true">
        <span
          v-for="year in ticks"
          :key="year"
          class="absolute bottom-1 -translate-x-px border-l border-ink/40 pl-1.5 font-mono text-micro text-muted"
          :class="{ 'max-sm:hidden': year === 2024 }"
          :style="{ left: position(year) }"
        >{{ year }}</span>
        <span class="absolute right-0 bottom-1 font-mono text-micro font-semibold text-accent">2026</span>
      </div>

      <ol class="mt-4 grid gap-3.5">
        <li v-for="track in tracks" :key="track.name">
          <p class="mb-1.5 font-mono text-micro tracking-label text-ink-2 uppercase">{{ track.name }}</p>
          <div class="relative h-3.5 bg-ink/8 md:h-4.5">
            <span
              v-for="item in track.spans"
              :key="item.from"
              class="absolute inset-y-0"
              :style="{ ...span(item.from, item.to), background: track.colour }"
            >
              <span class="sr-only">{{ item.label }}</span>
            </span>
          </div>
        </li>
      </ol>
    </div>
    <figcaption id="trajectory-caption" class="mt-5 text-small text-muted">
      2008 to 2026. Each new discipline was added to the others, not swapped for them.
    </figcaption>
  </figure>
</template>
