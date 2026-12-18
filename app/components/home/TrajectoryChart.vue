<script setup lang="ts">
// The whole career on one scale. Each discipline is a ridge: high in the years
// it was the job, lower where it stayed part of the work.
const FROM = 2008
const TO = 2027 // right edge: the end of 2026

// [year, level]. Levels are the owner's own account of how present each
// discipline was, not a measurement: high where it was the job, low where it
// stayed part of the work.
const tracks: { name: string; colour: string; summary: string; points: [number, number][] }[] = [
  {
    name: 'Graphic and web design, photography',
    colour: '#c79a68',
    summary: 'The main work from 2008 to 2016, and never dropped since.',
    points: [[2008, 0.9], [2016, 0.9], [2017.6, 0.36], [2022, 0.28], [2027, 0.32]],
  },
  {
    name: 'Product design and research',
    colour: '#2fd08d',
    summary: 'Present from the start, the main work from 2016 to today.',
    points: [[2008, 0.14], [2012, 0.22], [2015.4, 0.32], [2016.6, 0.92], [2027, 0.92]],
  },
  {
    name: 'Design leadership',
    colour: 'var(--color-violet)',
    summary: 'Coordinating a design team from 2016 to 2018, head of design in 2019 and 2020, and part of the work since.',
    points: [[2008, 0.04], [2015.4, 0.1], [2016.4, 0.86], [2018.3, 0.86], [2018.8, 0.5], [2019.3, 0.92], [2020.8, 0.92], [2021.6, 0.36], [2023.6, 0.36], [2024.6, 0.58], [2027, 0.6]],
  },
  {
    name: 'Frontend engineering',
    colour: '#62e0aa',
    summary: 'Always part of the day. The main work from 2018; now largely delegated to AI agents and reviewed by hand.',
    points: [[2008, 0.3], [2014, 0.36], [2017.5, 0.42], [2018.4, 0.92], [2025, 0.92], [2026.2, 0.72], [2027, 0.72]],
  },
  {
    name: 'AI and conversational interfaces',
    colour: 'var(--color-lime)',
    summary: 'A chatbot to validate features in 2018, steady work since ChatGPT launched in late 2022, a conversational interface in 2024, NOW today.',
    points: [[2008, 0], [2017.5, 0], [2018.3, 0.7], [2019.1, 0.1], [2022.7, 0.1], [2023.3, 0.46], [2023.9, 0.5], [2024.5, 0.84], [2025.3, 0.66], [2026.2, 0.96], [2027, 0.96]],
  },
  {
    name: 'Founder and product lead',
    colour: 'var(--color-signal)',
    summary: 'From 2024 to today.',
    points: [[2008, 0], [2023.6, 0], [2024.3, 0.78], [2025.8, 0.84], [2026.3, 1], [2027, 1]],
  },
]

const ticks = [2008, 2012, 2016, 2020, 2024]
const position = (year: number) => `${((year - FROM) / (TO - FROM)) * 100}%`

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t))
  return x * x * (3 - 2 * x)
}
// The ridge line of one track across the whole scale, in a 0–1000 by 0–100 box.
function ridge(points: [number, number][]) {
  const line: string[] = []
  for (let step = 0; step <= 200; step++) {
    const year = FROM + (step / 200) * (TO - FROM)
    let next = points.findIndex(([at]) => at >= year)
    if (next === -1) next = points.length - 1
    const [toYear, toLevel] = points[next]!
    const [fromYear, fromLevel] = points[Math.max(0, next - 1)]!
    const level = fromLevel + (toLevel - fromLevel) * smooth(toYear === fromYear ? 1 : (year - fromYear) / (toYear - fromYear))
    line.push(`${step * 5} ${(96 - level * 84).toFixed(1)}`)
  }
  return line.join(' L ')
}

const ridges = tracks.map((track) => {
  const line = ridge(track.points)
  // How high the line starts, as a share of the plot: the name is set just above it.
  const start = 4 + track.points[0]![1] * 84
  return { ...track, start, crest: `M ${line}`, mass: `M 0 100 L ${line} L 1000 100 Z` }
})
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

      <ol class="mt-3 grid">
        <li v-for="track in ridges" :key="track.name" class="border-b border-ink/15 pt-[clamp(1.125rem,2.3svh,1.75rem)] max-sm:pt-3.5">
          <div class="relative">
            <svg
              class="block h-10 w-full md:h-[clamp(2rem,4.6svh,3rem)]"
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path :d="track.mass" :fill="track.colour" fill-opacity="0.2" />
              <path :d="track.crest" fill="none" :stroke="track.colour" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" />
            </svg>
            <!-- The name sits on its own line, where the line starts; on a phone, under its chart -->
            <p
              class="absolute left-0 font-mono text-micro leading-none tracking-label text-ink-2 uppercase max-sm:static max-sm:pt-2.5 max-sm:pb-3"
              :style="{ bottom: `calc(${track.start}% + 0.45rem)` }"
            >{{ track.name }}</p>
          </div>
          <span class="sr-only">{{ track.summary }}</span>
        </li>
      </ol>
    </div>
    <figcaption id="trajectory-caption" class="mt-5 text-small text-muted">
      2008 to 2026. Each new discipline was added to the others, not swapped for them.
    </figcaption>
  </figure>
</template>
