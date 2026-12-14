<script setup lang="ts">
// The case study as one climb: a point per chapter along a rising profile.
// With `current`, it marks how far up this chapter is. Decorative: the
// chapter list and headings carry the same order in words.
const props = defineProps<{ total: number; current?: number }>()

const height = (t: number) => 0.06 + 0.78 * Math.pow(t, 1.5) + 0.07 * Math.sin(t * 10) + 0.035 * Math.sin(t * 23 + 1)
const x = (t: number) => 14 + t * 972
const y = (t: number) => 92 - height(t) * 84

const line = Array.from({ length: 121 }, (_, i) => `${x(i / 120).toFixed(1)} ${y(i / 120).toFixed(1)}`).join(' L ')
const points = computed(() =>
  Array.from({ length: props.total }, (_, i) => {
    const t = props.total > 1 ? i / (props.total - 1) : 0
    return { left: `${x(t) / 10}%`, top: `${y(t)}%`, here: i + 1 === props.current, past: props.current ? i + 1 < props.current : false }
  }),
)
</script>

<template>
  <div class="relative" aria-hidden="true">
    <svg class="block h-full w-full" viewBox="0 0 1000 100" preserveAspectRatio="none" focusable="false">
      <path :d="`M 14 100 L ${line} L 986 100 Z`" fill="currentColor" fill-opacity="0.07" />
      <path :d="`M ${line}`" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.25" vector-effect="non-scaling-stroke" />
    </svg>
    <span
      v-for="(point, index) in points"
      :key="index"
      class="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
      :class="point.here ? 'h-2.5 w-2.5 bg-signal ring-4 ring-signal/25' : point.past ? 'h-1.5 w-1.5 bg-signal' : 'h-1.5 w-1.5 bg-current opacity-60'"
      :style="{ left: point.left, top: point.top }"
    />
  </div>
</template>
