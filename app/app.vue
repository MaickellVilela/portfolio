<script setup lang="ts">
import display from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2?url'
import sans from '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url'

// The two faces every page opens with, so the first paint does not swap type.
useHead({
  link: [display, sans].map((href) => ({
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
