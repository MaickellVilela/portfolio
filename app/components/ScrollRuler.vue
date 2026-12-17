<script setup lang="ts">
// A ruler down the right edge that works as a map of the page and as its
// navigation: one numbered mark per section, a marker for where the reader
// is, and marks that grow as the pointer comes near and jump to their section
// when clicked. An altitude scale for the climb.
const route = useRoute()

type Mark = { number: string; label: string; at: number; target: HTMLElement; hash: string | null }
const marks = ref<Mark[]>([])
const focused = ref(-1)
const marker = ref<HTMLElement | null>(null)
const rail = ref<HTMLElement | null>(null)
const links = ref<HTMLElement[]>([])
const labels = ref<HTMLElement[]>([])

const HEADER = 64 // the sticky header a section stops under
const NEAR = 170 // px from the right edge where the ruler starts to respond
const SPREAD = 70 // px above and below the pointer that grow with it

let frame = 0
let pointer: { x: number; y: number } | null = null
let resizer: ResizeObserver | undefined

const reach = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

function nameOf(section: HTMLElement) {
  const named = section.dataset.ruler || section.getAttribute('aria-label')
  if (named) return named
  const by = section.getAttribute('aria-labelledby')
  const heading = (by && document.getElementById(by)) || section.querySelector('h1, h2')
  return heading?.textContent?.trim().replace(/\s+/g, ' ') ?? ''
}

function measure() {
  // Marked sections, plus every top-level block of the page.
  const found = [...document.querySelectorAll<HTMLElement>('[data-ruler], main header, main section')]
  const sections = found.filter((section) => !found.some((other) => other !== section && other.contains(section)))
  const total = reach()
  const next = sections.map((target, index) => ({
    number: String(index + 1).padStart(2, '0'),
    label: nameOf(target),
    // Where the page is scrolled to when this section sits under the header.
    at: Math.min(1, Math.max(0, (target.getBoundingClientRect().top + window.scrollY - HEADER) / total)),
    target,
    hash: target.id ? `#${target.id}` : null,
  }))
  // Keep marks far enough apart to be clicked: sections that end the page
  // would otherwise pile up at the bottom of the scale.
  const gap = 28 / Math.max(1, rail.value?.clientHeight ?? window.innerHeight)
  for (let index = next.length - 2; index >= 0; index--) {
    next[index]!.at = Math.min(next[index]!.at, next[index + 1]!.at - gap)
  }
  for (let index = 0; index < next.length; index++) {
    next[index]!.at = Math.max(next[index]!.at, index === 0 ? 0 : next[index - 1]!.at + gap)
  }
  marks.value = next
  nextTick(draw)
}

function draw() {
  frame = 0
  if (!marker.value || !rail.value) return
  const box = rail.value.getBoundingClientRect()
  const along = Math.min(1, Math.max(0, window.scrollY / reach()))
  marker.value.style.transform = `translateY(${along * box.height}px)`

  // How close the pointer is to the ruler, 0 to 1, eased.
  const raw = pointer ? Math.min(1, Math.max(0, 1 - (window.innerWidth - pointer.x) / NEAR)) : 0
  const near = raw * raw * (3 - 2 * raw)
  // Only one mark is named at a time: the one nearest the pointer.
  let nearest = -1
  let least = SPREAD
  const at = pointer?.y
  if (at !== undefined) {
    marks.value.forEach((mark, index) => {
      const away = Math.abs(at - (box.top + mark.at * box.height))
      if (away < least) { least = away; nearest = index }
    })
  }
  marks.value.forEach((mark, index) => {
    const y = box.top + mark.at * box.height
    const beside = pointer ? Math.exp(-Math.pow((pointer.y - y) / SPREAD, 2)) : 0
    const grow = near * beside
    const link = links.value[index]
    const label = labels.value[index]
    if (link) link.style.transform = `translateY(-50%) scale(${(1 + grow * 1.1).toFixed(3)})`
    // The nearest mark, or the one with keyboard focus, is named.
    if (label) label.style.opacity = focused.value === index ? '1' : index === nearest ? (near * near).toFixed(3) : '0'
  })
}

const schedule = () => {
  if (!frame) frame = requestAnimationFrame(draw)
}

function onPointer(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  pointer = { x: event.clientX, y: event.clientY }
  schedule()
}

function onLeave() {
  pointer = null
  schedule()
}

function go(mark: Mark) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: mark.at * reach(), behavior: calm ? 'auto' : 'smooth' })
  if (mark.hash) history.replaceState(history.state, '', mark.hash)
  // Move reading position too, for keyboard and screen-reader users.
  if (!mark.target.hasAttribute('tabindex')) mark.target.setAttribute('tabindex', '-1')
  mark.target.focus({ preventScroll: true })
}

function focus(index: number) {
  focused.value = index
  schedule()
}

onMounted(() => {
  measure()
  resizer = new ResizeObserver(measure)
  resizer.observe(document.body)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('pointermove', onPointer, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
})

onBeforeUnmount(() => {
  resizer?.disconnect()
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('pointermove', onPointer)
  document.documentElement.removeEventListener('pointerleave', onLeave)
  cancelAnimationFrame(frame)
})

watch(() => route.path, () => nextTick(measure))
</script>

<template>
  <nav
    v-show="marks.length > 1"
    class="pointer-events-none fixed top-20 right-0 bottom-4 z-30 hidden w-11 text-white mix-blend-difference lg:block print:hidden"
    aria-label="Sections of this page"
  >
    <!-- Scale and numbers take the inverse of whatever ground is behind them.
         The blend sits on the fixed element itself: on a child it would only
         blend inside this element and stay white on a light page. -->
    <div ref="rail" class="absolute inset-0">
      <div class="absolute inset-y-0 right-0 w-2 bg-[linear-gradient(currentColor_1px,transparent_1px)] bg-[length:100%_10px] opacity-50" aria-hidden="true" />
      <a
        v-for="(mark, index) in marks"
        :key="mark.number"
        ref="links"
        :href="mark.hash ?? '#main'"
        class="pointer-events-auto absolute right-0 flex origin-right -translate-y-1/2 items-center gap-1.5 py-2 pl-2 text-white no-underline will-change-transform hover:text-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-white"
        :style="{ top: `${mark.at * 100}%` }"
        :aria-label="`${mark.number}, ${mark.label}`"
        @click.prevent="go(mark)"
        @focus="focus(index)"
        @blur="focus(-1)"
      >
        <span class="font-mono text-[0.625rem] leading-none opacity-85" aria-hidden="true">{{ mark.number }}</span>
        <span class="block h-px w-4 bg-current" aria-hidden="true" />
      </a>
    </div>
  </nav>

  <!-- Names and the reading marker, outside the blend so they keep their own colours -->
  <div
    v-show="marks.length > 1"
    class="pointer-events-none fixed top-20 right-0 bottom-4 z-30 hidden w-11 lg:block print:hidden"
    aria-hidden="true"
  >
    <div class="absolute inset-0">
      <span
        v-for="mark in marks"
        :key="mark.number"
        ref="labels"
        class="absolute right-[4.25rem] max-w-64 -translate-y-1/2 truncate bg-night px-2.5 py-1.5 font-mono text-micro tracking-label whitespace-nowrap text-bone uppercase opacity-0 shadow-[0_0_0_1px_rgba(255,255,255,0.14)]"
        :style="{ top: `${mark.at * 100}%` }"
      >{{ mark.label }}</span>
      <span ref="marker" class="absolute top-0 right-0 -mt-[1.5px] block h-[3px] w-4 bg-signal" />
    </div>
  </div>
</template>
