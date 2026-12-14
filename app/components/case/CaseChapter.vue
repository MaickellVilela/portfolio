<script setup lang="ts">
// One chapter of a case study: number, title, a one-sentence claim, then evidence.
defineProps<{
  id: string
  number: string
  title: string
  claim: string
}>()
</script>

<template>
  <section
    :id="id"
    class="border-t border-ink py-[clamp(3.5rem,2.5rem+4vw,6.5rem)]"
    :aria-labelledby="`${id}-title`"
  >
    <header class="max-w-184">
      <p class="label">{{ number }}</p>
      <h2 :id="`${id}-title`" class="h2 mt-3.5">{{ title }}</h2>
      <p class="lead mt-5 text-ink">{{ claim }}</p>
    </header>
    <div class="mt-[clamp(1.75rem,1.5rem+1vw,2.75rem)]">
      <slot />
    </div>
  </section>
</template>
