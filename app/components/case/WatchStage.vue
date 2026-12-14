<script setup lang="ts">
// The two watch apps staged the same way as the phones: dark cases, light
// behind them. Captures are untouched.
defineProps<{
  apple: { src: string; alt: string }
  garmin: { src: string; alt: string }
}>()
</script>

<template>
  <div class="relative isolate grid grid-cols-2 items-center justify-items-center gap-[clamp(0.75rem,0.5rem+1.5vw,2rem)] overflow-hidden bg-now-ink px-[6%] py-[clamp(2rem,1.5rem+4vw,5.5rem)]">
    <div class="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[62%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-lime/30 blur-[clamp(3rem,8vw,7rem)]" aria-hidden="true" />
    <div class="w-[min(100%,15rem)] rounded-[24%] bg-[#17171a] p-[5%] shadow-[0_2rem_3.5rem_-1rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16)] [transform:rotate(-4deg)]">
      <img class="block w-full rounded-[18%]" :src="apple.src" width="416" height="496" loading="lazy" decoding="async" :alt="apple.alt">
    </div>
    <div class="w-[min(100%,16rem)] rounded-full bg-[#17171a] p-[6%] shadow-[0_2rem_3.5rem_-1rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.16),inset_0_0_0_0.4rem_#222226] [transform:rotate(3deg)]">
      <img class="block w-full rounded-full" :src="garmin.src" width="454" height="454" loading="lazy" decoding="async" :alt="garmin.alt">
    </div>
  </div>
</template>
