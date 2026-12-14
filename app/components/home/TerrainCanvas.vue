<script setup lang="ts">
// The hero landscape: stacked ridges drawn as dark masses, lit along their
// crests by a light that follows the pointer, and one orange route that finds
// a way across. Complex terrain, one coherent line.
// Decorative: the page says the same thing in words.
const canvas = ref<HTMLCanvasElement | null>(null)

const LAYERS = 17
const FAR = [36, 112, 78] // hazy emerald, far away
const NEAR = [4, 12, 9] // almost black, close

let frame = 0
let running = false
let visible = true
let width = 0
let height = 0
let ratio = 1
let light = 0.7
let lightTarget = 0.7
let drawn = 0 // how much of the route has been drawn, 0 to 1
let started = 0
let reduced = false
let observer: IntersectionObserver | undefined
let resizer: ResizeObserver | undefined

// Deterministic per-layer phases, so the landscape is the same on every visit.
const seed = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}
const phases = Array.from({ length: LAYERS }, (_, i) => [seed(i) * 9, seed(i + 50) * 9, seed(i + 99) * 9])

function ridge(layer: number, x: number, time: number) {
  const depth = layer / (LAYERS - 1) // 0 far, 1 near
  const [a = 0, b = 0, c = 0] = phases[layer] ?? []
  const u = x / width
  const base = height * (0.34 + 0.66 * Math.pow(depth, 1.18))
  const amplitude = height * (0.045 + 0.085 * depth)
  const drift = time * (0.018 + 0.03 * depth)
  const wave =
    Math.sin(u * (2.2 + depth * 1.6) + a + drift) * 0.55 +
    Math.sin(u * (5.1 + depth * 3.2) + b - drift * 1.4) * 0.3 +
    Math.sin(u * (11 + depth * 6) + c + drift * 0.6) * 0.15
  // A massif on the right in the distance, flattening toward the viewer.
  const peak = Math.exp(-Math.pow((u - 0.72) / 0.26, 2)) * height * 0.2 * (1 - depth)
  return base - wave * amplitude - peak
}

function draw(now: number) {
  const context = canvas.value?.getContext('2d')
  if (!context) return
  const time = reduced ? 40 : now / 1000
  light += (lightTarget - light) * 0.06

  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.clearRect(0, 0, width, height)

  // The light source, low in the sky behind the massif.
  const glow = context.createRadialGradient(width * light, height * 0.3, 0, width * light, height * 0.3, Math.max(width, height) * 0.55)
  glow.addColorStop(0, 'rgba(0, 143, 89, 0.5)')
  glow.addColorStop(0.45, 'rgba(0, 66, 37, 0.3)')
  glow.addColorStop(1, 'rgba(11, 31, 24, 0)')
  context.fillStyle = glow
  context.fillRect(0, 0, width, height)

  const step = Math.max(6, width / 220)
  const route: [number, number][] = []

  for (let layer = 0; layer < LAYERS; layer++) {
    const depth = layer / (LAYERS - 1)
    const tone = FAR.map((value, index) => Math.round(value + (NEAR[index]! - value) * Math.pow(depth, 0.7)))

    context.beginPath()
    context.moveTo(0, height)
    for (let x = 0; x <= width + step; x += step) context.lineTo(x, ridge(layer, x, time))
    context.lineTo(width, height)
    context.closePath()
    context.fillStyle = `rgb(${tone.join(',')})`
    context.fill()

    // Light catches each crest where it faces the source.
    const crest = context.createLinearGradient(0, 0, width, 0)
    const reach = 0.2 + 0.16 * (1 - depth)
    const strength = 0.2 + 0.7 * (1 - Math.abs(depth - 0.42))
    crest.addColorStop(Math.max(0, light - reach), 'rgba(196, 237, 67, 0)')
    crest.addColorStop(Math.min(1, Math.max(0, light)), `rgba(196, 237, 67, ${strength.toFixed(2)})`)
    crest.addColorStop(Math.min(1, light + reach), 'rgba(196, 237, 67, 0)')
    context.beginPath()
    for (let x = 0; x <= width + step; x += step) {
      const y = ridge(layer, x, time)
      if (x === 0) context.moveTo(x, y)
      else context.lineTo(x, y)
    }
    // Drawn before the next mass, so its glow spills up from the seam behind it.
    context.strokeStyle = crest
    context.lineWidth = 1.5 + depth * 1.5
    context.shadowColor = `rgba(196, 237, 67, ${(0.55 * strength).toFixed(2)})`
    context.shadowBlur = 22
    context.stroke()
    context.shadowBlur = 0

    // The route crosses every ridge once, from the near left to the far right.
    const along = 1 - depth
    const origin = width < 640 ? 0.7 : 0.46
    const x = width * (origin + (0.78 - origin) * Math.pow(along, 0.85) + 0.018 * Math.sin(along * 6))
    route.unshift([x, ridge(layer, x, time) - 1])
  }

  // Route: starts at the viewer and climbs away.
  if (!started) started = now
  drawn = reduced ? 1 : Math.min(1, (now - started) / 2600)
  const shown = Math.max(2, Math.round(route.length * drawn))
  context.beginPath()
  for (let index = 0; index < shown; index++) {
    const [x, y] = route[index]!
    if (index === 0) context.moveTo(x, y)
    else {
      const [px, py] = route[index - 1]!
      context.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2)
    }
  }
  context.strokeStyle = '#ff7a2f'
  context.lineWidth = 2.5
  context.lineJoin = 'round'
  context.lineCap = 'round'
  context.shadowColor = 'rgba(255, 122, 47, 0.55)'
  context.shadowBlur = 14
  context.stroke()
  context.shadowBlur = 0

  // Waypoints: where it started and where it is heading.
  const [startX, startY] = route[0]!
  context.fillStyle = '#ff7a2f'
  context.beginPath()
  context.arc(startX, startY, 5, 0, Math.PI * 2)
  context.fill()
  if (drawn === 1) {
    const [endX, endY] = route[route.length - 1]!
    context.beginPath()
    context.arc(endX, endY, 3.5, 0, Math.PI * 2)
    context.fill()
    context.strokeStyle = 'rgba(255, 122, 47, 0.5)'
    context.lineWidth = 1
    context.beginPath()
    context.arc(endX, endY, 9, 0, Math.PI * 2)
    context.stroke()
  }
}

// Thirty frames a second is plenty for a landscape that drifts.
let last = 0
function loop(now: number) {
  if (!running) return
  if (now - last >= 33) {
    last = now
    draw(now)
  }
  frame = requestAnimationFrame(loop)
}

function start() {
  if (running || reduced || !visible || document.hidden) return
  running = true
  frame = requestAnimationFrame(loop)
}

function stop() {
  running = false
  cancelAnimationFrame(frame)
}

function resize() {
  const element = canvas.value
  if (!element) return
  const box = element.getBoundingClientRect()
  ratio = Math.min(window.devicePixelRatio || 1, 2)
  width = box.width
  height = box.height
  element.width = Math.round(width * ratio)
  element.height = Math.round(height * ratio)
  if (!running) draw(performance.now())
}

function onPointer(event: PointerEvent) {
  lightTarget = Math.min(0.95, Math.max(0.05, event.clientX / window.innerWidth))
}

function onVisibility() {
  if (document.hidden) stop()
  else start()
}

onMounted(() => {
  const element = canvas.value
  if (!element) return
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  resizer = new ResizeObserver(resize)
  resizer.observe(element)
  observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true
    if (visible) start()
    else stop()
  })
  observer.observe(element)
  window.addEventListener('pointermove', onPointer, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  resize()
  start()
})

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  resizer?.disconnect()
  window.removeEventListener('pointermove', onPointer)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <canvas ref="canvas" class="block h-full w-full" aria-hidden="true" />
</template>
