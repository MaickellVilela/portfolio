<script setup lang="ts">
// Real screenshots staged as objects: three phones as dark slabs, turned
// toward each other, with the product's lime light spilling from behind them.
// The screens are untouched captures; only the staging is composed.
defineProps<{
  shots: { src: string; alt: string }[]
  /** Crop the stage at the bottom, for use as a strip. */
  cropped?: boolean
}>()

const pose = [
  'origin-right [transform:rotateY(24deg)_translateZ(-2rem)] translate-y-[6%]',
  'z-10 [transform:translateZ(2rem)]',
  'origin-left [transform:rotateY(-24deg)_translateZ(-2rem)] translate-y-[6%]',
]
</script>

<template>
  <div
    class="relative isolate overflow-hidden bg-now-ink"
    :class="cropped ? 'h-[clamp(13rem,9rem+24vw,30rem)]' : 'pb-[clamp(1.5rem,1rem+3vw,4rem)]'"
  >
    <!-- Light from behind the devices -->
    <div class="pointer-events-none absolute top-[18%] left-1/2 -z-10 h-[70%] w-[62%] -translate-x-1/2 rounded-[50%] bg-lime/35 blur-[clamp(3rem,8vw,7rem)]" aria-hidden="true" />
    <div class="pointer-events-none absolute top-[30%] left-1/2 -z-10 h-[45%] w-[28%] -translate-x-1/2 rounded-[50%] bg-lime/40 blur-[clamp(2rem,5vw,4rem)]" aria-hidden="true" />

    <div class="mx-auto grid w-[min(92%,54rem)] grid-cols-3 items-start gap-[clamp(0.25rem,1.5vw,1.5rem)] pt-[clamp(1.5rem,1rem+3vw,4rem)] [perspective:1800px]">
      <div
        v-for="(shot, index) in shots"
        :key="shot.src"
        class="rounded-[clamp(0.7rem,3vw,2.4rem)] bg-[#17171a] p-[clamp(0.15rem,0.55vw,0.45rem)] shadow-[0_2.5rem_4rem_-1rem_rgba(0,0,0,0.9),inset_0_0_0_1px_rgba(255,255,255,0.14)]"
        :class="pose[index]"
      >
        <img
          class="block w-full rounded-[clamp(0.55rem,2.5vw,2rem)]"
          :src="shot.src"
          width="720"
          height="1566"
          loading="lazy"
          decoding="async"
          :alt="shot.alt"
        >
      </div>
    </div>
    <!-- The ground they stand on -->
    <div v-if="!cropped" class="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-linear-to-t from-now-ink via-now-ink/85 to-transparent" aria-hidden="true" />
  </div>
</template>
