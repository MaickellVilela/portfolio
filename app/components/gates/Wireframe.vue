<script setup lang="ts">
// The site's four page templates, drawn as structure only: bars stand for
// text and blocks for media, so nothing of the study itself is shown.
defineProps<{ kind: 'home' | 'chapter' | 'timeline' | 'companies' }>()
const lines = (widths: number[]) => widths.map((width) => `${width}%`)
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-[#cdced6] bg-white text-[#282835]" aria-hidden="true">
    <!-- Browser bar -->
    <div class="flex items-center gap-1.5 border-b border-[#cdced6] bg-[#eff2f3] px-3 py-2">
      <i v-for="dot in 3" :key="dot" class="block size-1.5 rounded-full bg-[#cdced6]" />
      <i class="ml-3 block h-1.5 w-1/3 rounded-full bg-[#cdced6]" />
    </div>

    <!-- Site header, the same on every template -->
    <div class="flex items-center justify-between bg-[#282835] px-4 py-2.5">
      <i class="block h-2 w-14 rounded-full bg-white" />
      <span class="flex gap-2.5">
        <i v-for="item in 4" :key="item" class="block h-1.5 w-7 rounded-full bg-white/50" />
        <i class="block size-3 rounded-full border border-white/70" />
      </span>
    </div>

    <!-- Home: the study's opening and its chapters -->
    <div v-if="kind === 'home'" class="aspect-[4/3]">
      <div class="grid h-[46%] grid-cols-[1fr_38%] items-center gap-4 bg-[#2f5894] px-5">
        <span class="grid gap-2">
          <i class="block h-3 w-4/5 rounded-full bg-white" />
          <i class="block h-3 w-3/5 rounded-full bg-white" />
          <i class="mt-1 block h-1.5 w-full rounded-full bg-white/50" />
          <i class="block h-1.5 w-2/3 rounded-full bg-white/50" />
        </span>
        <span class="relative block aspect-square">
          <i class="absolute top-[8%] left-[10%] block size-[58%] rounded-full bg-white/25" />
          <i class="absolute right-[6%] bottom-[10%] block size-[36%] rounded-full bg-[#b71d2a]" />
          <i class="absolute top-[12%] right-[18%] block size-[16%] rounded-full bg-white/60" />
        </span>
      </div>
      <div class="grid grid-cols-4 gap-2.5 p-4">
        <span v-for="card in 4" :key="card" class="grid gap-1.5 rounded-[5px] border border-[#cdced6] p-2.5">
          <i class="block size-4 rounded-full bg-[#2f5894]" />
          <i class="block h-1.5 w-full rounded-full bg-[#282835]" />
          <i class="block h-1 w-4/5 rounded-full bg-[#cdced6]" />
          <i class="block h-1 w-3/5 rounded-full bg-[#cdced6]" />
          <i class="mt-1 block h-1 w-1/3 rounded-full bg-[#b71d2a]" />
        </span>
      </div>
    </div>

    <!-- Chapter: a long read with a sidebar that follows the reader -->
    <div v-else-if="kind === 'chapter'" class="grid aspect-[4/3] grid-cols-[27%_1fr]">
      <div class="grid content-start gap-2.5 border-r border-[#cdced6] bg-[#eff2f3] p-3.5">
        <i class="block h-1.5 w-3/4 rounded-full bg-[#282835]" />
        <span v-for="(width, index) in lines([80, 64, 88, 56, 72, 60])" :key="index" class="flex items-center gap-1.5">
          <i class="block h-3 w-0.5" :class="index === 2 ? 'bg-[#b71d2a]' : 'bg-transparent'" />
          <i class="block h-1 rounded-full" :class="index === 2 ? 'bg-[#b71d2a]' : 'bg-[#cdced6]'" :style="{ width }" />
        </span>
      </div>
      <div class="grid content-start gap-2 p-4">
        <i class="block h-2.5 w-3/5 rounded-full bg-[#282835]" />
        <span class="mt-1 flex gap-1.5">
          <i class="block h-4 w-14 rounded-full bg-[#2f5894]" />
          <i v-for="tab in 2" :key="tab" class="block h-4 w-14 rounded-full border border-[#cdced6]" />
        </span>
        <i v-for="(width, index) in lines([100, 96, 88, 62])" :key="index" class="block h-1 rounded-full bg-[#cdced6]" :style="{ width }" />
        <span class="my-1 grid h-16 place-items-center rounded-[5px] bg-[#eff2f3]">
          <i class="block size-6 rounded-full bg-[#2f5894]/40" />
        </span>
        <i v-for="(width, index) in lines([100, 92, 70])" :key="`b${index}`" class="block h-1 rounded-full bg-[#cdced6]" :style="{ width }" />
        <span class="mt-1.5 grid gap-1.5 border-t border-[#cdced6] pt-2">
          <span v-for="(width, index) in lines([70, 58])" :key="`r${index}`" class="flex items-center gap-1.5">
            <i class="block h-1 w-2 rounded-full bg-[#b71d2a]" />
            <i class="block h-1 rounded-full bg-[#cdced6]" :style="{ width }" />
          </span>
        </span>
      </div>
    </div>

    <!-- Timeline: the history of the field, event by event -->
    <div v-else-if="kind === 'timeline'" class="relative aspect-[4/3] px-5 py-4">
      <i class="block h-2.5 w-2/5 rounded-full bg-[#282835]" />
      <i class="absolute top-12 bottom-4 left-1/2 block w-px bg-[#cdced6]" />
      <div class="mt-5 grid gap-3">
        <span v-for="event in 4" :key="event" class="grid grid-cols-[1fr_1.25rem_1fr] items-center">
          <span class="grid gap-1.5 rounded-[5px] border border-[#cdced6] bg-white p-2" :class="event % 2 ? '' : 'col-start-3'">
            <i class="block h-1.5 w-8 rounded-full bg-[#b71d2a]" />
            <i class="block h-1 w-full rounded-full bg-[#282835]" />
            <i class="block h-1 w-3/4 rounded-full bg-[#cdced6]" />
          </span>
          <i class="col-start-2 row-start-1 mx-auto block size-2.5 rounded-full border-2 border-white" :class="event === 2 ? 'bg-[#b71d2a]' : 'bg-[#2f5894]'" />
        </span>
      </div>
    </div>

    <!-- Companies: a directory with filters, and a profile that opens over it -->
    <div v-else class="relative aspect-[4/3] p-4">
      <i class="block h-2.5 w-1/2 rounded-full bg-[#282835]" />
      <span class="mt-3 flex gap-2">
        <i v-for="select in 3" :key="select" class="block h-5 w-1/4 rounded-full border border-[#cdced6]" />
      </span>
      <div class="mt-3 grid grid-cols-4 gap-2">
        <span v-for="card in 12" :key="card" class="grid justify-items-center gap-1.5 rounded-[5px] border border-[#cdced6] p-2">
          <i class="block size-5 rounded-full bg-[#eff2f3]" />
          <i class="block h-1 w-4/5 rounded-full bg-[#282835]" />
          <i class="block h-2 w-3/5 rounded-full bg-[#2f5894]/25" />
        </span>
      </div>
      <i class="absolute inset-0 block bg-[#282835]/45" />
      <div class="absolute top-[14%] right-[9%] bottom-[9%] left-[30%] grid content-start gap-2 rounded-[5px] bg-white p-3.5">
        <span class="flex items-center justify-between">
          <span class="flex items-center gap-2">
            <i class="block size-6 rounded-full bg-[#eff2f3]" />
            <i class="block h-2 w-16 rounded-full bg-[#282835]" />
          </span>
          <i class="block size-3 rounded-full border border-[#282835]" />
        </span>
        <span v-for="row in 4" :key="row" class="grid grid-cols-[30%_1fr] gap-2 border-t border-[#eff2f3] pt-2">
          <i class="block h-1 w-full rounded-full bg-[#2f5894]" />
          <span class="grid gap-1">
            <i class="block h-1 w-full rounded-full bg-[#cdced6]" />
            <i class="block h-1 w-2/3 rounded-full bg-[#cdced6]" />
          </span>
        </span>
      </div>
    </div>
  </div>
</template>
