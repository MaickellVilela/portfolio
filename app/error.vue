<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)

useSeoMeta({ title: () => (notFound.value ? 'Page not found · Maickell Vilela' : 'Something went wrong · Maickell Vilela'), robots: 'noindex' })
</script>

<template>
  <NuxtLayout>
    <section class="wrap py-section">
      <p class="label">{{ notFound ? 'Error 404' : `Error ${error.statusCode}` }}</p>
      <h1 class="display mt-5 max-w-[14ch]">{{ notFound ? 'This page does not exist.' : 'Something went wrong.' }}</h1>
      <p class="lead mt-7 max-w-measure">
        {{ notFound ? 'The address may be from an earlier version of this site.' : 'Please try again in a moment.' }}
      </p>
      <div class="mt-9 flex flex-wrap gap-x-10 gap-y-4">
        <a class="arrow-link" :href="useRuntimeConfig().app.baseURL">Home</a>
        <a class="arrow-link" :href="`${useRuntimeConfig().app.baseURL}work/now/`">NOW case study</a>
      </div>
    </section>
  </NuxtLayout>
</template>
