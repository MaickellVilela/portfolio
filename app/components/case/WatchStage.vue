<script setup lang="ts">
// The two watches as they are: NOW running on an Apple Watch and on a Garmin.
defineProps<{
  apple: { src: string; alt: string }
  garmin: { src: string; alt: string }
}>()
</script>

<template>
  <div class="relative isolate grid grid-cols-2 items-center justify-items-center gap-[clamp(0.75rem,0.5rem+2vw,3rem)] overflow-hidden bg-now-ink px-[7%] py-[clamp(2rem,1.5rem+3.5vw,5rem)]">
    <img class="block h-auto w-[min(100%,15rem)]" :src="apple.src" width="600" height="959" loading="lazy" decoding="async" :alt="apple.alt">
    <img class="block h-auto w-[min(100%,18.5rem)]" :src="garmin.src" width="709" height="910" loading="lazy" decoding="async" :alt="garmin.alt">
  </div>
</template>
