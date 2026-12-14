<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)

useSeoMeta({ title: () => (notFound.value ? 'Page not found · Maickell Vilela' : 'Something went wrong · Maickell Vilela'), robots: 'noindex' })
</script>

<template>
  <NuxtLayout>
    <NotFound :status="error.statusCode" />
  </NuxtLayout>
</template>
