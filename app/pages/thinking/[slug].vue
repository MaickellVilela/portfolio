<script setup lang="ts">
const route = useRoute()
const path = `/thinking/${route.params.slug}`

const { data: article } = await useAsyncData(`thinking-${route.params.slug}`, () =>
  queryCollection('thinking').path(path).first(),
)

// Drafts are readable only in development.
if (!article.value || (article.value.draft && !import.meta.dev)) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

usePageSeo({
  title: article.value.title,
  description: article.value.description,
  path,
  type: 'article',
})

const published = new Date(`${article.value.date}T12:00:00`).toLocaleDateString('en-GB', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})
</script>

<template>
  <article v-if="article" class="wrap pt-[clamp(3rem,2rem+5vw,7rem)]">
    <header class="max-w-184">
      <p class="label">
        <NuxtLink class="text-inherit" to="/thinking">Thinking</NuxtLink>
        <span aria-hidden="true"> / </span>{{ published }}
        <span v-if="article.draft" class="ml-2 border border-current px-1.5 py-0.5 text-accent">Draft</span>
      </p>
      <h1 class="display mt-5">{{ article.title }}</h1>
      <p class="lead mt-7">{{ article.description }}</p>
    </header>
    <ContentRenderer class="prose mt-12 border-t border-ink pt-8" :value="article" />
    <p class="mt-12 print:hidden"><NuxtLink class="arrow-link" to="/thinking">All notes</NuxtLink></p>
  </article>
</template>
