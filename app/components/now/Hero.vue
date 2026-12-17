<script setup lang="ts">
// The opening of the NOW case: the mark, and the product on every screen it
// runs on, standing in a line that climbs from the wrist to the trainer's desk.
const base = useRuntimeConfig().app.baseURL
const asset = (file: string) => `${base}work/now/${file}`
</script>

<template>
  <div
    class="relative isolate aspect-[10/9] overflow-hidden md:aspect-[1200/540]"
    role="img"
    aria-label="The NOW mark above the product on four screens, from smallest to largest: a Garmin watch, an Apple Watch, an iPhone and the trainer workspace on a desktop, each showing the same training."
  >
    <img class="absolute top-[2%] left-0 h-auto w-[52%] md:top-[7%] md:w-[30%]" :src="asset('now-logo-two-tone-dark.svg')" width="873" height="207" alt="">

    <!-- Trainer workspace -->
    <img
      class="absolute top-[47%] right-[-14%] h-auto w-[78%] rounded-[clamp(0.4rem,1vw,0.9rem)] ring-1 ring-white/15 md:top-[20%] md:right-0 md:w-[60%]"
      :src="asset('studio-plan.webp')"
      :srcset="`${asset('studio-plan-800.webp')} 800w, ${asset('studio-plan.webp')} 1440w`"
      sizes="(min-width: 76rem) 42rem, (min-width: 48rem) 56vw, 72vw"
      width="1440"
      height="900"
      fetchpriority="high"
      alt=""
    >

    <!-- iPhone -->
    <div class="absolute bottom-[-7%] left-[38%] w-[25%] rounded-[clamp(0.7rem,2.6vw,2.2rem)] bg-[#17171a] p-[clamp(0.15rem,0.45vw,0.4rem)] ring-1 ring-white/20 md:left-[30%] md:w-[15.5%]">
      <img
        class="block h-auto w-full rounded-[clamp(0.55rem,2.2vw,1.9rem)]"
        :src="asset('iphone-01-home.webp')"
        :srcset="`${asset('iphone-01-home-400.webp')} 400w, ${asset('iphone-01-home.webp')} 720w`"
        sizes="(min-width: 76rem) 11rem, 24vw"
        width="720"
        height="1566"
        alt=""
      >
    </div>

    <!-- Watches -->
    <img class="absolute bottom-[-3%] left-[17%] h-auto w-[20%] md:left-[15.5%] md:w-[12%]" :src="asset('watch-apple.webp')" width="600" height="959" alt="">
    <img class="absolute bottom-[-3%] left-[-5%] h-auto w-[22%] md:left-0 md:w-[13.5%]" :src="asset('watch-garmin.webp')" width="709" height="910" alt="">
  </div>
</template>
