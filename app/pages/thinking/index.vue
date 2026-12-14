<script setup lang="ts">
const { articles, hasPublished, showDrafts } = await useThinking()

// The section exists for readers only once something is published.
if (!hasPublished.value && !showDrafts) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

usePageSeo({
  title: 'Thinking',
  description: 'Notes by Maickell Vilela on product leadership, systems, AI agents and product quality.',
  path: '/thinking',
})

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })
</script>

<template>
  <div>
    <PageHead
      theme="theme-wine"
      label="Thinking"
      title="Notes from the work."
      deck="Things I have had to decide while building products, written down while they are still fresh."
    />

    <section class="wrap" aria-label="Articles">
      <ol class="border-t border-ink">
        <li
          v-for="article in articles"
          :key="article.path"
          class="grid gap-x-gutter gap-y-2 border-b border-rule py-7 lg:grid-cols-12"
        >
          <p class="pt-1.5 font-mono text-micro uppercase tracking-[0.06em] text-muted lg:col-span-3">
            {{ formatDate(article.date) }}
            <span v-if="article.draft" class="ml-2 border border-current px-1.5 py-0.5 text-accent">Draft</span>
          </p>
          <div class="lg:col-span-9">
            <h2 class="h3"><NuxtLink class="no-underline hover:underline" :to="article.path">{{ article.title }}</NuxtLink></h2>
            <p class="mt-2 max-w-measure text-ink-2">{{ article.description }}</p>
          </div>
        </li>
      </ol>
    </section>
  </div>
</template>
