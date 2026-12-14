<script setup lang="ts">
import serif from '@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2?url'
import sans from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url'

// The two faces every page opens with, so the first paint does not swap type.
useHead({
  link: [serif, sans].map((href) => ({
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    href,
    crossorigin: 'anonymous',
  })),
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
