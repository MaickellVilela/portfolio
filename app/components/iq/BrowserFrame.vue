<script setup lang="ts">
// A plain window around a screen capture, so interface shots read as product and not as pictures.
defineProps<{ address?: string }>()
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-[#c3cbe0] bg-white shadow-[0_40px_90px_-40px_rgb(2_43_86/0.55)]">
    <div class="flex h-8 items-center gap-1.5 border-b border-[#e3e7f2] bg-[#f1f3f9] px-3" aria-hidden="true">
      <span class="h-2 w-2 rounded-full bg-[#c9d0e2]" />
      <span class="h-2 w-2 rounded-full bg-[#c9d0e2]" />
      <span class="h-2 w-2 rounded-full bg-[#c9d0e2]" />
      <span v-if="address" class="ml-3 truncate font-mono text-[0.6875rem] text-[#5b667f]">{{ address }}</span>
    </div>
    <slot />
  </div>
</template>
