<script setup lang="ts">
// One sheet of NOW's visual system, drawn from the brand kit's own files and
// values: the three hues in their proportion, the neutrals, the symbol in its
// approved placements, the title typeface, the sports and the ornaments.
const base = useRuntimeConfig().app.baseURL
const file = (name: string) => `${base}work/now/brand/${name}`

useHead({
  style: [
    `@font-face{font-family:"Archivo NOW";src:url(${file('archivo-italic.woff2')}) format("woff2");font-style:italic;font-weight:100 900;font-display:swap}`,
  ],
})

const hues = [
  { name: 'Voltage', hex: '#a8f41b', job: 'Action, the chevrons, running', share: 'flex-[8]' },
  { name: 'Ultraviolet', hex: '#813cf9', job: 'The counterweight', share: 'flex-1' },
  { name: 'Afterburn', hex: '#fd6b27', job: 'Warmth', share: 'flex-1' },
]
const neutrals = [
  { name: 'Ink', hex: '#0b0b0c' },
  { name: 'Graphite', hex: '#1c1c1e' },
  { name: 'Graphite light', hex: '#2a2a2d' },
  { name: 'Edge', hex: '#3f3f46' },
  { name: 'Faint', hex: '#71717a' },
  { name: 'Subtle', hex: '#a1a1aa' },
  { name: 'Muted', hex: '#d4d4d8' },
  { name: 'Light', hex: '#f4f4f5' },
  { name: 'Paper', hex: '#fafafa' },
]
// The five approved placements of the symbol.
const placements = [
  { ground: '#0b0b0c', symbol: 'now-symbol-voltage.svg', name: 'Voltage on Ink' },
  { ground: '#a8f41b', symbol: 'now-symbol-ink.svg', name: 'Ink on Voltage' },
  { ground: '#fafafa', symbol: 'now-symbol-ink.svg', name: 'Ink on paper' },
  { ground: '#813cf9', symbol: 'now-symbol-light.svg', name: 'Light on Ultraviolet' },
  { ground: '#fd6b27', symbol: 'now-symbol-ink.svg', name: 'Ink on Afterburn' },
]
const weights = [400, 500, 600, 700, 800, 900]
const sports = [
  { name: 'Run', colour: 'Voltage' },
  { name: 'Ride', colour: 'Ultraviolet light' },
  { name: 'Swim', colour: 'Afterburn' },
  { name: 'Strength', colour: 'Grey' },
]
const chevron = 'M61.2891 46.0664L41.6289 91.0352H18.2988L37.7988 46.4316L0 0H23.7881L61.2891 46.0664Z'
const period = 39.387
const run = 40
const dashes = [
  { d: 'M40.0488 11.9541H0L3.24414 0H43.292L40.0488 11.9541Z', fill: '#a8f41b' },
  { d: 'M92.0488 11.9541H52L55.2441 0H95.292L92.0488 11.9541Z', fill: '#813cf9' },
  { d: 'M144.049 11.9541H104L107.244 0H147.292L144.049 11.9541Z', fill: '#fd6b27' },
]
const cell = 'border-[#3f3f46] p-[clamp(1rem,0.75rem+1.2vw,1.75rem)]'
const tag = 'font-mono text-micro tracking-label text-[#a1a1aa] uppercase'
</script>

<template>
  <div class="grid grid-cols-1 border border-[#3f3f46] bg-[#0b0b0c] text-[#f4f4f5] lg:grid-cols-12">
    <!-- Colour -->
    <div :class="[cell, 'border-b lg:col-span-7 lg:border-r']">
      <p :class="tag">Colour · three hues, Voltage four fifths</p>
      <div class="mt-4 flex h-[clamp(5rem,3rem+8vw,9rem)] overflow-hidden rounded-sm" aria-hidden="true">
        <span v-for="hue in hues" :key="hue.name" :class="hue.share" :style="{ background: hue.hex }" />
      </div>
      <ul class="mt-3 grid gap-x-6 gap-y-1 text-small sm:grid-cols-3">
        <li v-for="hue in hues" :key="hue.name" class="flex items-baseline gap-2">
          <span class="inline-block h-2.5 w-2.5 shrink-0 rounded-full" :style="{ background: hue.hex }" aria-hidden="true" />
          <span><strong class="font-semibold">{{ hue.name }}</strong> <span class="text-[#a1a1aa]">{{ hue.job }}</span></span>
        </li>
      </ul>
      <div class="mt-6 flex overflow-hidden rounded-sm ring-1 ring-[#3f3f46]" aria-hidden="true">
        <span v-for="tone in neutrals" :key="tone.name" class="h-10 flex-1" :style="{ background: tone.hex }" />
      </div>
      <p class="mt-2 flex justify-between font-mono text-micro text-[#a1a1aa]">
        <span>Ink</span><span class="max-sm:hidden">Nine neutrals, each with a name and a job</span><span>Paper</span>
      </p>
    </div>

    <!-- Symbol -->
    <div :class="[cell, 'border-b lg:col-span-5']">
      <p :class="tag">Symbol · five placements, no others</p>
      <ul class="mt-4 grid grid-cols-5 gap-2">
        <li
          v-for="place in placements"
          :key="place.name"
          class="grid aspect-square place-items-center rounded-sm"
          :class="{ 'ring-1 ring-[#3f3f46]': place.ground === '#0b0b0c' }"
          :style="{ background: place.ground }"
        >
          <img class="w-[46%]" :src="file(place.symbol)" width="220" height="199" loading="lazy" :alt="place.name">
        </li>
      </ul>
      <p :class="[tag, 'mt-8']">Sports · a colour each</p>
      <img class="mt-4 w-full max-w-88" :src="file('pictograms-all-colour.svg')" width="1325" height="244" loading="lazy" alt="Four pictograms: a runner in lime, a cyclist in violet, a swimmer in orange and a lifter in grey.">
      <ul class="mt-3 flex max-w-88 justify-between font-mono text-micro text-[#a1a1aa]">
        <li v-for="sport in sports" :key="sport.name">{{ sport.name }}</li>
      </ul>
    </div>

    <!-- Type -->
    <div :class="[cell, 'border-b lg:col-span-7 lg:border-r lg:border-b-0']">
      <p :class="tag">Type · Archivo Italic for titles, Inter for reading</p>
      <p class="archivo mt-4 text-[clamp(2.25rem,1.2rem+4.6vw,5rem)] leading-[0.95] font-extrabold tracking-[-0.02em]">6 × 400 m Intervals</p>
      <p class="archivo mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] text-[#d4d4d8]" aria-label="Weights from 400 to 900">
        <span v-for="weight in weights" :key="weight" :style="{ fontWeight: weight }">{{ weight }}</span>
      </p>
    </div>

    <!-- Ornaments -->
    <div :class="[cell, 'overflow-hidden lg:col-span-5']">
      <p :class="tag">Ornaments · one per piece</p>
      <svg class="mt-5 block h-12 max-w-none" :viewBox="`0 0 ${run * period + 22} 92`" aria-hidden="true" focusable="false">
        <path v-for="n in run" :key="n" :d="chevron" fill="#a8f41b" :transform="`translate(${((n - 1) * period).toFixed(3)} 0)`" />
      </svg>
      <svg class="mt-7 block h-3" viewBox="0 0 148 12" aria-hidden="true" focusable="false">
        <path v-for="dash in dashes" :key="dash.fill" :d="dash.d" :fill="dash.fill" />
      </svg>
      <p class="mt-4 font-mono text-micro text-[#a1a1aa]">The chevron stripe and the three dashes</p>
    </div>
  </div>
</template>

<style scoped>
.archivo {
  font-family: 'Archivo NOW', var(--font-display, sans-serif);
  font-style: italic;
}
</style>
