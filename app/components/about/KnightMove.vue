<script setup lang="ts">
// A knight's move, drawn the way the rest of the site draws routes: the one
// piece that does not travel in a straight line and can pass over what is in
// its way. The faint points are the other squares it could have reached.
const SIZE = 5
const cell = 40
const centre = (file: number, rank: number) => [file * cell + cell / 2, (SIZE - 1 - rank) * cell + cell / 2] as const

const from = centre(1, 0)
const to = centre(2, 2)
const corner = centre(1, 2)
const others = [[0, 2], [3, 1]].map(([file, rank]) => centre(file!, rank!))
const blocked = [centre(1, 1), centre(2, 1)]
</script>

<template>
  <svg viewBox="0 0 200 200" role="img" aria-label="A chess knight’s move on a small board: two squares up and one across, passing over the pieces in between.">
    <g fill="none" stroke="var(--rule)" stroke-width="1">
      <path v-for="n in SIZE + 1" :key="`h${n}`" :d="`M 0 ${(n - 1) * cell} H 200`" />
      <path v-for="n in SIZE + 1" :key="`v${n}`" :d="`M ${(n - 1) * cell} 0 V 200`" />
    </g>
    <!-- What stands in the way -->
    <rect v-for="(square, index) in blocked" :key="`b${index}`" :x="square[0] - 9" :y="square[1] - 9" width="18" height="18" fill="var(--muted)" opacity="0.55" />
    <!-- The other squares in reach -->
    <circle v-for="(square, index) in others" :key="`o${index}`" :cx="square[0]" :cy="square[1]" r="3" fill="var(--ink)" opacity="0.4" />
    <path
      :d="`M ${from[0]} ${from[1]} C ${from[0] - 26} ${from[1] - 44}, ${corner[0] - 14} ${corner[1] - 6}, ${to[0]} ${to[1]}`"
      fill="none"
      stroke="var(--color-signal)"
      stroke-width="2"
      stroke-linecap="round"
    />
    <circle :cx="from[0]" :cy="from[1]" r="5" fill="var(--color-signal)" />
    <circle :cx="to[0]" :cy="to[1]" r="4" fill="var(--paper)" stroke="var(--color-signal)" stroke-width="2" />
    <circle :cx="to[0]" :cy="to[1]" r="10" fill="none" stroke="var(--color-signal)" stroke-opacity="0.5" />
  </svg>
</template>
