<script setup lang="ts">
// The frame a canvas drawing sits in: a title, and the tools that canvas offers.
defineProps<{ title: string; tools?: string[]; tone?: 'before' | 'after' }>()
</script>

<template>
  <div class="overflow-hidden rounded-xl bg-white text-[#25262e] shadow-[0_24px_60px_-28px_rgba(10,10,10,0.55)] ring-1 ring-black/10">
    <div class="flex items-center justify-between gap-4 border-b border-[#e2e2e2] px-4 py-2.5">
      <p class="flex items-center gap-2.5 text-[0.8125rem] font-semibold">
        <span class="size-2 rounded-full" :class="tone === 'before' ? 'bg-[#8a9ba8]' : 'bg-[#c5267e]'" aria-hidden="true" />
        {{ title }}
      </p>
      <ul v-if="tools?.length" class="flex flex-wrap justify-end gap-1.5 max-sm:hidden" aria-label="Tools on this canvas">
        <li v-for="tool in tools" :key="tool" class="rounded border border-[#e2e2e2] px-2 py-0.5 text-[0.6875rem] text-[#6b6b6b]">{{ tool }}</li>
      </ul>
    </div>
    <slot />
  </div>
</template>
