<script setup lang="ts">
// Chapter index for long case studies.
const props = defineProps<{
  chapters: { id: string; number: string; title: string }[]
}>()

const current = ref('')
let observer: IntersectionObserver | undefined

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) current.value = entry.target.id
      }
    },
    { rootMargin: '-20% 0px -70% 0px' },
  )
  for (const chapter of props.chapters) {
    const element = document.getElementById(chapter.id)
    if (element) observer.observe(element)
  }
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav aria-label="Chapters">
    <p class="label">Fourteen chapters</p>
    <ol class="mt-6 grid grid-cols-1 gap-x-gutter border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="chapter in chapters" :key="chapter.id" class="border-b border-rule">
        <a
          :href="`#${chapter.id}`"
          :aria-current="current === chapter.id ? 'true' : undefined"
          class="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-2 py-3.5 text-ink no-underline hover:text-accent aria-[current=true]:text-accent"
        >
          <span class="font-mono text-micro text-accent">{{ chapter.number }}</span>
          <span class="font-display text-serif-s leading-tight font-semibold [font-stretch:88%]">{{ chapter.title }}</span>
        </a>
      </li>
    </ol>
  </nav>
</template>
