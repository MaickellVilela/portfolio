<script setup lang="ts">
// Opening of an inner page: a coloured plate with label, title and optional deck.
withDefaults(defineProps<{ label: string; title: string; deck?: string; theme?: string }>(), {
  deck: undefined,
  theme: 'theme-racing',
})
</script>

<template>
  <header :class="theme" class="relative overflow-hidden">
    <div class="wrap pt-[clamp(3rem,2rem+5vw,7rem)] pb-[clamp(2.5rem,2rem+3vw,5rem)]">
      <p class="label text-ink-2">{{ label }}</p>
      <h1 class="display mt-5 max-w-[15ch]">{{ title }}</h1>
      <p v-if="deck" class="lead mt-7 max-w-152">{{ deck }}</p>
    </div>
  </header>
</template>
