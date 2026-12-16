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
  /** Let the lines thin out toward the edge, so they can run under text. */
  fade?: boolean
  /** Size the box to hold every line, instead of cropping at 600 by 400. */
  fit?: boolean
}>(), { seed: 1, rings: 10, inner: 26, step: 19, fade: false, fit: false })

const box = computed(() => {
  if (!props.fit) return '-100 0 600 400'
  const reach = (props.inner + props.rings * props.step) * 1.45
  return `${200 - reach * 1.25} ${200 - reach} ${reach * 2.5} ${reach * 2}`
})

const phase = (n: number) => {
  const x = Math.sin((props.seed * 31 + n) * 127.1) * 43758.5453
  return (x - Math.floor(x)) * Math.PI * 2
}

const paths = computed(() => {
  // A fitted box is thousands of units wide, so whole numbers are precise enough.
  const places = props.fit ? 0 : 1
  const [a, b, c] = [phase(1), phase(2), phase(3)]
  return Array.from({ length: props.rings }, (_, ring) => {
    const radius = props.inner + ring * props.step
    // Lines far from the summit wander more, as slopes do lower down.
    const loose = 0.5 + ring / props.rings
    const points: [number, number][] = []
    for (let index = 0; index < 60; index++) {
      const angle = (index / 60) * Math.PI * 2
      // Every line bends at the same angles, only more so lower down. A line
      // is then always outside the one before it, so no two ever cross, as
      // on a real map.
      const r = radius * (1
        + 0.13 * loose * Math.sin(angle * 2 + a)
        + 0.08 * loose * Math.sin(angle * 3 + b)
        + 0.035 * loose * Math.sin(angle * 7 + c))
      points.push([200 + Math.cos(angle) * r * 1.25, 200 + Math.sin(angle) * r])
    }
    // A closed smooth curve through the midpoints.
    const mid = (i: number) => {
      const [x1, y1] = points[i % 60]!
      const [x2, y2] = points[(i + 1) % 60]!
      return `${((x1 + x2) / 2).toFixed(places)} ${((y1 + y2) / 2).toFixed(places)}`
    }
    let d = `M ${mid(0)}`
    for (let index = 1; index <= 60; index++) {
      const [x, y] = points[index % 60]!
      d += ` Q ${x.toFixed(places)} ${y.toFixed(places)} ${mid(index)}`
    }
    // Every fourth line is an index contour, drawn heavier.
    return {
      d: `${d} Z`,
      index: ring % 4 === 3,
      opacity: props.fade ? Math.max(0.06, 1 - Math.pow(ring / (props.rings - 1), 0.45)) : 1,
    }
  })
})
</script>

<template>
  <svg :viewBox="box" fill="none" stroke="currentColor" aria-hidden="true" focusable="false">
    <path
      v-for="(path, index) in paths"
      :key="index"
      :d="path.d"
      vector-effect="non-scaling-stroke"
      :stroke-width="path.index ? 1.6 : 0.8"
      :stroke-opacity="path.opacity"
    />
  </svg>
</template>
