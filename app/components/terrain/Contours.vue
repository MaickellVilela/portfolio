<script setup lang="ts">
// Contour lines around one summit, as on a topographic map. The same terrain
// as the hero, seen from above. Decorative; the colour comes from the parent.
const props = withDefaults(defineProps<{
  seed?: number
  rings?: number
  /** Radius of the innermost line, in viewBox units (the box is 400 wide). */
  inner?: number
  /** Distance between two lines. */
  step?: number
}>(), { seed: 1, rings: 10, inner: 26, step: 19 })

const phase = (n: number) => {
  const x = Math.sin((props.seed * 31 + n) * 127.1) * 43758.5453
  return (x - Math.floor(x)) * Math.PI * 2
}

const paths = computed(() => {
  const [a, b, c] = [phase(1), phase(2), phase(3)]
  return Array.from({ length: props.rings }, (_, ring) => {
    const radius = props.inner + ring * props.step
    // Lines far from the summit wander more, as slopes do lower down.
    const loose = 0.5 + ring / props.rings
    const points: [number, number][] = []
    for (let index = 0; index < 60; index++) {
      const angle = (index / 60) * Math.PI * 2
      const r = radius * (1
        + 0.13 * loose * Math.sin(angle * 2 + a + ring * 0.16)
        + 0.08 * loose * Math.sin(angle * 3 + b - ring * 0.22)
        + 0.035 * loose * Math.sin(angle * 7 + c + ring * 0.3))
      points.push([200 + Math.cos(angle) * r * 1.25, 200 + Math.sin(angle) * r])
    }
    // A closed smooth curve through the midpoints.
    const mid = (i: number) => {
      const [x1, y1] = points[i % 60]!
      const [x2, y2] = points[(i + 1) % 60]!
      return `${((x1 + x2) / 2).toFixed(1)} ${((y1 + y2) / 2).toFixed(1)}`
    }
    let d = `M ${mid(0)}`
    for (let index = 1; index <= 60; index++) {
      const [x, y] = points[index % 60]!
      d += ` Q ${x.toFixed(1)} ${y.toFixed(1)} ${mid(index)}`
    }
    // Every fourth line is an index contour, drawn heavier.
    return { d: `${d} Z`, index: ring % 4 === 3 }
  })
})
</script>

<template>
  <svg viewBox="-100 0 600 400" fill="none" stroke="currentColor" aria-hidden="true" focusable="false">
    <path
      v-for="(path, index) in paths"
      :key="index"
      :d="path.d"
      vector-effect="non-scaling-stroke"
      :stroke-width="path.index ? 1.6 : 0.8"
    />
  </svg>
</template>
