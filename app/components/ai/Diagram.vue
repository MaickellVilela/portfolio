<script setup lang="ts">
// Three small diagrams, one per place AI shows up, in the site's terrain
// language: a profile, a route over ridges, routes meeting at a pass. They
// take their colours from whatever ground they sit on.
defineProps<{ kind: 'interface' | 'capability' | 'workforce' }>()

// Interface: the sentence becomes the session's own profile: a warm-up,
// six hard efforts with easy recoveries, a cool-down.
const profile = (() => {
  const level = (x: number) => {
    if (x < 44) return 0.26
    if (x > 268) return 0.2
    const t = ((x - 44) / (268 - 44)) * 6
    return 0.2 + 0.72 * Math.pow(Math.sin(Math.PI * (t % 1)), 2)
  }
  const points: string[] = []
  for (let x = 0; x <= 320; x += 2) {
    // Ease the plateaus into the efforts.
    const y = (level(x - 2) + level(x) * 2 + level(x + 2)) / 4
    points.push(`${x} ${(130 - y * 66).toFixed(1)}`)
  }
  return points.join(' L ')
})()

// Capability: three ridges, each higher than the last, and the crest of each.
const ridges = [0, 1, 2].map((index) => {
  const cx = 104 + index * 62
  const top = 78 - index * 20
  return {
    cx,
    top,
    mass: `M ${cx - 86} 116 C ${cx - 40} 116, ${cx - 30} ${top}, ${cx} ${top} C ${cx + 30} ${top}, ${cx + 40} 116, ${cx + 86} 116 Z`,
    crest: `M ${cx - 86} 116 C ${cx - 40} 116, ${cx - 30} ${top}, ${cx} ${top} C ${cx + 30} ${top}, ${cx + 40} 116, ${cx + 86} 116`,
  }
})

// Workforce: five routes leave one person, cross the ground apart, and meet
// at a single pass before anything goes on.
const lanes = [-2, -1, 0, 1, 2].map((lane, index) => ({
  d: `M 22 66 C 70 66, 70 ${66 + lane * 24}, 120 ${66 + lane * 24} S 200 ${66 + lane * 9}, 246 66`,
  // How far along each agent is.
  at: [[176, 28], [128, 42], [196, 66], [150, 86], [108, 113]][index]!,
  lead: lane === 0,
}))
</script>

<template>
  <svg v-if="kind === 'interface'" class="w-full" viewBox="0 0 320 132" role="img" aria-label="A spoken sentence on top becomes the profile of the session below: a warm-up, six hard efforts and a cool-down.">
    <rect x="0" y="0" width="212" height="34" rx="17" fill="var(--paper-2)" />
    <text x="16" y="21.5" font-family="var(--font-mono)" font-size="11" fill="var(--ink)">“six times 400 m hard…”</text>
    <path d="M 30 38 V 106" fill="none" stroke="var(--color-signal)" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="0.5 5" />
    <path :d="`M 0 132 L ${profile} L 320 132 Z`" fill="var(--color-lime)" fill-opacity="0.16" />
    <path :d="`M ${profile}`" fill="none" stroke="var(--color-lime)" stroke-width="2" stroke-linejoin="round" />
    <circle cx="30" cy="112.8" r="3.5" fill="var(--color-signal)" />
  </svg>

  <svg v-else-if="kind === 'capability'" class="w-full" viewBox="0 0 320 132" role="img" aria-label="A model’s answer climbs over three ridges, schema, parser and contract, before it reaches the point where it is saved.">
    <!-- Clipped at the ground line, so no crest shows below it -->
    <clipPath id="ridge-ground"><rect x="0" y="0" width="320" height="116" /></clipPath>
    <g clip-path="url(#ridge-ground)">
      <g v-for="ridge in ridges" :key="ridge.cx">
        <path :d="ridge.mass" fill="var(--paper)" />
        <path :d="ridge.mass" fill="var(--color-emerald)" fill-opacity="0.14" />
        <path :d="ridge.crest" fill="none" stroke="var(--color-emerald)" stroke-width="1.5" />
      </g>
    </g>
    <path d="M 18 116 H 314" fill="none" stroke="var(--color-emerald)" stroke-width="1.5" stroke-linecap="round" />
    <path
      d="M 18 110 C 60 110, 78 78, 104 78 S 150 58, 166 58 S 210 38, 228 38 S 268 24, 296 24"
      fill="none"
      stroke="var(--color-signal)"
      stroke-width="2"
      stroke-linecap="round"
    />
    <circle cx="18" cy="110" r="5" fill="var(--color-signal)" />
    <circle v-for="ridge in ridges" :key="`w${ridge.cx}`" :cx="ridge.cx" :cy="ridge.top" r="3.5" fill="var(--paper)" stroke="var(--color-signal)" stroke-width="2" />
    <circle cx="296" cy="24" r="11" fill="var(--color-emerald)" />
    <path d="M 290.5 24 l 4 4 l 7 -8" fill="none" stroke="#07140f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <text x="18" y="129" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--muted)">MODEL</text>
    <text v-for="(gate, index) in ['SCHEMA', 'PARSER', 'CONTRACT']" :key="gate" :x="104 + index * 62" y="129" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--muted)">{{ gate }}</text>
  </svg>

  <svg v-else-if="kind === 'workforce'" class="w-full" viewBox="0 0 320 132" role="img" aria-label="One person sends five agents out on separate routes. All of them return through one pass, where the work is reviewed, before one route goes on to the same person.">
    <!-- The ground: contour lines around the pass -->
    <g fill="none" stroke="var(--ink)" stroke-opacity="0.16" stroke-width="1">
      <ellipse cx="246" cy="66" rx="26" ry="20" />
      <ellipse cx="246" cy="66" rx="52" ry="38" />
      <ellipse cx="246" cy="66" rx="82" ry="58" />
      <ellipse cx="246" cy="66" rx="116" ry="80" />
    </g>
    <path
      v-for="lane in lanes"
      :key="lane.d"
      :d="lane.d"
      fill="none"
      stroke-linecap="round"
      :stroke="lane.lead ? 'var(--color-signal)' : 'var(--color-lime)'"
      :stroke-width="lane.lead ? 2 : 1.5"
      :stroke-dasharray="lane.lead ? undefined : '0.5 5'"
    />
    <circle v-for="lane in lanes" :key="`a${lane.d}`" :cx="lane.at[0]" :cy="lane.at[1]" r="3.5" fill="var(--color-lime)" />
    <path d="M 246 66 H 298" fill="none" stroke="var(--color-signal)" stroke-width="2" />
    <circle cx="246" cy="66" r="7" fill="var(--paper)" stroke="var(--ink)" stroke-width="2" />
    <circle cx="22" cy="66" r="9" fill="var(--ink)" />
    <circle cx="302" cy="66" r="9" fill="var(--ink)" />
    <text x="246" y="92" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--muted)">REVIEW</text>
  </svg>
</template>
