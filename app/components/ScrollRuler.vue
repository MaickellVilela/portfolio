<script setup lang="ts">
// A ruler down the right edge that works as a map of the page: one numbered
// mark per section, and a marker for where the reader is. An altitude scale
// for the climb. Decorative: headings and links carry the same structure.
const route = useRoute()
const marks = ref<{ label: string; at: number }[]>([])
const marker = ref<HTMLElement | null>(null)
const rail = ref<HTMLElement | null>(null)

let frame = 0
let resizer: ResizeObserver | undefined

const reach = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

function place() {
  frame = 0
  if (!marker.value || !rail.value) return
  const along = Math.min(1, Math.max(0, window.scrollY / reach()))
  marker.value.style.transform = `translateY(${along * rail.value.clientHeight}px)`
}

function measure() {
  const sections = [...document.querySelectorAll<HTMLElement>('[data-ruler]')]
  const total = reach()
  marks.value = sections.map((section, index) => ({
    label: String(index + 1).padStart(2, '0'),
    // Where the page is scrolled to when this section reaches the top.
    at: Math.min(1, (section.getBoundingClientRect().top + window.scrollY) / total),
  }))
  place()
}

const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(place)
}

onMounted(() => {
  measure()
  resizer = new ResizeObserver(measure)
  resizer.observe(document.body)
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  resizer?.disconnect()
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})

watch(() => route.path, () => nextTick(measure))
</script>

<template>
  <div
    v-show="marks.length > 1"
    class="pointer-events-none fixed top-20 right-0 bottom-4 z-30 hidden w-11 lg:block print:hidden"
    aria-hidden="true"
  >
    <!-- Scale and numbers take the inverse of whatever ground is behind them -->
    <div ref="rail" class="absolute inset-0 text-white mix-blend-difference">
      <div class="absolute inset-y-0 right-0 w-2 bg-[linear-gradient(currentColor_1px,transparent_1px)] bg-[length:100%_10px] opacity-50" />
      <div
        v-for="mark in marks"
        :key="mark.label"
        class="absolute right-0 flex -translate-y-1/2 items-center gap-1.5"
        :style="{ top: `${mark.at * 100}%` }"
      >
        <span class="font-mono text-[0.625rem] leading-none opacity-80">{{ mark.label }}</span>
        <span class="block h-px w-4 bg-current" />
      </div>
    </div>
    <span ref="marker" class="absolute top-0 right-0 -mt-[1.5px] block h-[3px] w-4 bg-signal" />
  </div>
</template>
