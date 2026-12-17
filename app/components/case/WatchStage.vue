<script setup lang="ts">
// The two watches as they are: NOW running on an Apple Watch and on a Garmin.
defineProps<{
  apple: { src: string; alt: string }
  garmin: { src: string; alt: string }
}>()
</script>

<template>
  <div class="relative isolate grid grid-cols-2 items-center justify-items-center gap-[clamp(0.75rem,0.5rem+2vw,3rem)] overflow-hidden bg-now-ink px-[7%] py-[clamp(2rem,1.5rem+3.5vw,5rem)]">
    <div class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_28%_55%,rgba(139,108,240,0.30),transparent_70%),radial-gradient(55%_60%_at_74%_52%,rgba(196,237,67,0.16),transparent_70%)]" aria-hidden="true" />
    <img class="block h-auto w-[min(100%,20rem)] drop-shadow-[0_2rem_2.5rem_rgba(0,0,0,0.6)]" :src="apple.src" width="760" height="1038" loading="lazy" decoding="async" :alt="apple.alt">
    <img class="block h-auto w-[min(100%,21rem)] drop-shadow-[0_2rem_2.5rem_rgba(0,0,0,0.6)]" :src="garmin.src" width="760" height="900" loading="lazy" decoding="async" :alt="garmin.alt">
  </div>
</template>
