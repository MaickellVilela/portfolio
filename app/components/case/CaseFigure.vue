<script setup lang="ts">
// A numbered figure. The caption states the takeaway, not a description.
defineProps<{
  number: number | string
  caption: string
  note?: string
}>()
</script>

<template>
  <figure class="my-figure">
    <slot />
    <figcaption class="mt-3.5 grid max-w-176 gap-1 border-t border-rule pt-3 text-small text-ink-2">
      <span class="label">Fig. {{ number }}</span>
      <span>{{ caption }}</span>
      <span v-if="note" class="text-muted">{{ note }}</span>
    </figcaption>
  </figure>
</template>
