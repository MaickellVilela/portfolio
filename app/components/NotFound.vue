<script setup lang="ts">
defineProps<{ status?: number }>()
const base = useRuntimeConfig().app.baseURL
</script>

<template>
  <section class="wrap py-section">
    <p class="label">Error {{ status ?? 404 }}</p>
    <h1 class="display mt-5 max-w-[14ch]">
      {{ (status ?? 404) === 404 ? 'This page does not exist.' : 'Something went wrong.' }}
    </h1>
    <p class="lead mt-7 max-w-measure">
      {{ (status ?? 404) === 404 ? 'The address may be from an earlier version of this site.' : 'Please try again in a moment.' }}
    </p>
    <div class="mt-9 flex flex-wrap gap-x-10 gap-y-4">
      <a class="arrow-link" :href="base">Home</a>
      <a class="arrow-link" :href="`${base}work/now/`">NOW case study</a>
    </div>
  </section>
</template>
