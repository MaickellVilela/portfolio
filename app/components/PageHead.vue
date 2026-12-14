<script setup lang="ts">
// Opening of an inner page: label, title, optional deck.
defineProps<{ label: string; title: string; deck?: string }>()
</script>

<template>
  <header class="wrap pt-[clamp(3rem,2rem+5vw,7rem)] pb-[clamp(2.5rem,2rem+3vw,5rem)]">
    <p class="label">{{ label }}</p>
    <h1 class="display mt-5 max-w-[16ch]">{{ title }}</h1>
    <p v-if="deck" class="lead mt-7 max-w-152">{{ deck }}</p>
  </header>
</template>
