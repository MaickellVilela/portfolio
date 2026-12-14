<script setup lang="ts">
// Every claim about a product's state carries one of these labels.
export type Status = 'published' | 'validation' | 'prototype' | 'planned' | 'target' | 'measured'

const props = defineProps<{ status: Status }>()

const labels: Record<Status, string> = {
  published: 'Published',
  validation: 'In validation',
  prototype: 'Prototype',
  planned: 'Planned',
  target: 'Target',
  measured: 'Measured',
}

// Shape carries the state as well as fill, so it never depends on colour.
const marks: Record<Status, string> = {
  published: 'rounded-full bg-current',
  measured: 'rounded-full bg-current',
  validation: 'rounded-full bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]',
  prototype: '',
  planned: 'rounded-full border-dashed',
  target: 'rotate-45 scale-85',
}
</script>

<template>
  <span class="inline-flex items-center gap-2 whitespace-nowrap font-mono text-micro font-medium uppercase tracking-[0.06em] text-ink">
    <span class="size-[0.7em] flex-none border-[1.5px] border-current" :class="marks[props.status]" aria-hidden="true" />
    {{ labels[props.status] }}
  </span>
</template>
