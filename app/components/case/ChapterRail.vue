<script setup lang="ts">
// Sticky chapter list for long case studies. The current chapter is marked by
// weight and a bar, never by colour alone.
const props = defineProps<{
  chapters: { id: string; number: string; title: string }[]
}>()

const current = ref(props.chapters[0]?.id ?? '')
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
  <nav class="print:hidden" aria-label="Chapters">
    <p class="label mb-3">Chapters</p>
    <ol class="border-l border-rule">
      <li v-for="chapter in chapters" :key="chapter.id">
        <a
          :href="`#${chapter.id}`"
          :aria-current="current === chapter.id ? 'true' : undefined"
          class="-ml-px grid grid-cols-[2rem_minmax(0,1fr)] gap-1 border-l-2 border-transparent py-1.5 pl-3.5 text-small leading-snug text-muted no-underline hover:text-ink aria-[current=true]:border-ink aria-[current=true]:font-semibold aria-[current=true]:text-ink"
        >
          <span class="pt-0.5 font-mono text-micro">{{ chapter.number }}</span>
          <span>{{ chapter.title }}</span>
        </a>
      </li>
    </ol>
  </nav>
</template>
