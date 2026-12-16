<script setup lang="ts">
// A problem and its answer side by side, so a solution is never shown without
// the reason it exists.
defineProps<{ problem: string; answer: string }>()
</script>

<template>
  <dl class="grid grid-cols-1 border-y border-ink md:grid-cols-2">
    <div class="py-5 md:pr-gutter">
      <dt class="label">The problem</dt>
      <dd class="mt-2 text-pretty text-ink-2">{{ problem }}</dd>
    </div>
    <div class="border-t border-rule py-5 md:border-t-0 md:border-l md:pl-gutter">
      <dt class="label text-accent">The answer</dt>
      <dd class="mt-2 text-pretty">{{ answer }}</dd>
    </div>
  </dl>
</template>
