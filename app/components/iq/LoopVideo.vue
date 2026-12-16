<script setup lang="ts">
// A short silent loop of a 3D scene. Plays only while on screen; with reduced
// motion it stays on its poster and offers controls instead. The edges fade
// into the section, so the scene sits on the page and not in a box.
const props = withDefaults(defineProps<{ src: string; poster: string; label: string; zoom?: number; ratio?: string }>(), {
  zoom: 1,
  ratio: '1280 / 718',
})

const video = ref<HTMLVideoElement | null>(null)
const still = ref(false)

onMounted(() => {
  const el = video.value
  if (!el) return
  still.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (still.value) return
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) el.play().catch(() => {})
      else el.pause()
    },
    { threshold: 0.2 },
  )
  observer.observe(el)
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<template>
  <div class="iq-fade overflow-hidden" :style="{ aspectRatio: props.ratio }">
    <video
      ref="video"
      class="block h-full w-full object-cover"
      :style="{ transform: `scale(${props.zoom})` }"
      :poster="props.poster"
      :aria-label="label"
      :controls="still"
      width="1280"
      height="718"
      muted
      loop
      playsinline
      preload="none"
    >
      <source :src="src" type="video/mp4">
    </video>
  </div>
</template>

<style scoped>
.iq-fade {
  mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, #000 58%, transparent 100%);
}
</style>
