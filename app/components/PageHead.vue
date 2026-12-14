<script setup lang="ts">
// Opening of an inner page: a coloured plate with label, title and optional deck.
withDefaults(defineProps<{ label: string; title: string; deck?: string; theme?: string }>(), {
  deck: undefined,
  theme: 'theme-racing',
})
</script>

<template>
  <header :class="theme" class="relative isolate overflow-hidden" :data-ruler="label">
    <TerrainContours
      class="pointer-events-none absolute top-1/2 right-[-18%] -z-10 h-[190%] -translate-y-1/2 text-accent/25 max-md:right-[-70%] max-md:text-accent/15"
      :seed="title.length"
      :rings="13"
    />
    <div class="wrap pt-[clamp(3rem,2rem+5vw,7rem)] pb-[clamp(2.5rem,2rem+3vw,5rem)]">
      <p class="label text-ink-2">{{ label }}</p>
      <h1 class="display mt-5 max-w-[15ch]">{{ title }}</h1>
      <p v-if="deck" class="lead mt-7 max-w-152">{{ deck }}</p>
    </div>
  </header>
</template>
