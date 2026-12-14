<script setup lang="ts">
// Eighteen years on one scale. Each discipline is a ridge that rises in the
// years it was practised, taken from the roles listed on the resume. The
// height only says "practised then"; it measures nothing else.
const FROM = 2008
const TO = 2027 // right edge: the end of 2026

const tracks = [
  { name: 'Graphic and web design, photography', colour: '#c79a68', spans: [{ from: 2008, to: 2017, label: '2008 to 2016' }] },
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

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t))
  return x * x * (3 - 2 * x)
}
const SLOPE = 1.1 // years a ridge takes to rise or fall

// The ridge line of one track across the whole scale, in a 0–1000 by 0–100 box.
function ridge(spans: { from: number; to: number }[]) {
  const line: string[] = []
  for (let step = 0; step <= 380; step++) {
    const year = FROM + (step / 380) * (TO - FROM)
    let level = 0
    for (const span of spans) {
      const rise = smooth((year - span.from + SLOPE / 2) / SLOPE)
      // A span that reaches the right edge is still going: it does not fall.
      const fall = span.to >= TO ? 1 : 1 - smooth((year - span.to + SLOPE / 2) / SLOPE)
      level = Math.max(level, rise * fall)
    }
    line.push(`${((step / 380) * 1000).toFixed(1)} ${(96 - level * 84).toFixed(1)}`)
  }
  return line.join(' L ')
}

const ridges = tracks.map((track) => {
  const line = ridge(track.spans)
  return { ...track, crest: `M ${line}`, mass: `M 0 100 L ${line} L 1000 100 Z` }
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
        <li v-for="track in ridges" :key="track.name" class="relative border-b border-ink/15">
          <p class="relative z-10 pt-3 font-mono text-micro tracking-label text-ink-2 uppercase">{{ track.name }}</p>
          <svg
            class="-mt-1 block h-10 w-full md:h-12"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path :d="track.mass" :fill="track.colour" fill-opacity="0.2" />
            <path :d="track.crest" fill="none" :stroke="track.colour" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" />
          </svg>
          <span v-for="item in track.spans" :key="item.from" class="sr-only">{{ item.label }}</span>
        </li>
      </ol>
    </div>
    <figcaption id="trajectory-caption" class="mt-5 text-small text-muted">
      2008 to 2026. Each new discipline was added to the others, not swapped for them.
    </figcaption>
  </figure>
</template>
