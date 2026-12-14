<script setup lang="ts">
// Three small diagrams, one per place AI shows up. Drawn as masses, not wires,
// in the colours of whatever ground they sit on.
defineProps<{ kind: 'interface' | 'capability' | 'workforce' }>()
</script>

<template>
  <svg v-if="kind === 'interface'" class="w-full" viewBox="0 0 320 132" role="img" aria-label="A spoken sentence on top turns into a row of structured blocks below.">
    <rect x="0" y="0" width="230" height="40" rx="20" fill="var(--paper-2)" />
    <text x="18" y="25" font-family="var(--font-mono)" font-size="11" fill="var(--ink)">“six times 400 m hard…”</text>
    <path d="M40 46 v20" stroke="var(--color-lime)" stroke-width="5" />
    <path d="M30 60 l10 12 l10 -12 z" fill="var(--color-lime)" />
    <g>
      <rect x="0" y="92" width="52" height="40" fill="var(--muted)" />
      <rect v-for="n in 6" :key="n" :x="58 + (n - 1) * 34" y="80" width="18" height="52" fill="var(--color-lime)" />
      <rect v-for="n in 5" :key="`r${n}`" :x="78 + (n - 1) * 34" y="112" width="12" height="20" fill="var(--muted)" />
      <rect x="262" y="100" width="58" height="32" fill="var(--muted)" />
    </g>
  </svg>
  <svg v-else-if="kind === 'capability'" class="w-full" viewBox="0 0 320 132" role="img" aria-label="A model’s answer passes three gates, schema, parser and contract, before it is saved.">
    <circle cx="26" cy="66" r="26" fill="var(--color-signal)" />
    <text x="26" y="70" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="600" fill="#160a03">MODEL</text>
    <rect x="52" y="60" width="216" height="12" fill="var(--rule)" />
    <g v-for="(gate, index) in ['SCHEMA', 'PARSER', 'CONTRACT']" :key="gate">
      <rect :x="92 + index * 62" y="18" width="16" height="96" fill="var(--ink)" />
      <text :x="100 + index * 62" y="130" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--muted)">{{ gate }}</text>
    </g>
    <rect x="276" y="44" width="44" height="44" fill="var(--color-emerald)" />
    <path d="M287 66 l8 8 l14 -16" fill="none" stroke="#07140f" stroke-width="5" />
  </svg>
  <svg v-else-if="kind === 'workforce'" class="w-full" viewBox="0 0 320 132" role="img" aria-label="One person directs five parallel lanes of agents, and their work returns through one gate.">
    <circle cx="20" cy="66" r="20" fill="var(--ink)" />
    <g v-for="n in 5" :key="n">
      <rect x="64" :y="6 + (n - 1) * 26" width="170" height="16" :fill="n === 3 ? 'var(--color-signal)' : 'var(--paper-2)'" />
      <rect :x="64 + [120, 60, 150, 90, 30][n - 1]!" :y="6 + (n - 1) * 26" width="20" height="16" fill="var(--color-lime)" />
    </g>
    <rect x="250" y="0" width="14" height="132" fill="var(--ink)" />
    <circle cx="300" cy="66" r="20" fill="var(--ink)" />
    <rect x="40" y="62" width="24" height="8" fill="var(--ink)" />
    <rect x="264" y="62" width="16" height="8" fill="var(--ink)" />
  </svg>
</template>
