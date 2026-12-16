<script setup lang="ts">
// Chapter index for long case studies.
defineProps<{
  chapters: { id: string; number: string; title: string }[]
  label?: string
}>()
</script>

<template>
  <nav aria-label="Chapters">
    <p class="label">{{ label ?? 'Twelve chapters' }}</p>
    <CaseClimbProfile class="mt-6 h-24 text-accent md:h-36" :total="chapters.length" />
    <ol class="mt-4 grid grid-cols-1 gap-x-gutter border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="chapter in chapters" :key="chapter.id" class="border-b border-rule">
        <a
          :href="`#${chapter.id}`"
          class="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-2 py-3.5 text-ink no-underline hover:text-accent"
        >
          <span class="font-mono text-micro text-accent">{{ chapter.number }}</span>
          <span class="font-display text-title-s leading-tight font-semibold">{{ chapter.title }}</span>
        </a>
      </li>
    </ol>
  </nav>
</template>
