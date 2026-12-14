<script setup lang="ts">
// Decisions with what was turned down and why. Rows stack on small screens.
export interface Decision {
  date: string
  decision: string
  instead: string
  reason: string
}

defineProps<{ decisions: Decision[] }>()

const row = 'grid gap-2 border-b border-rule lg:grid-cols-[6.5rem_minmax(0,5fr)_minmax(0,4fr)_minmax(0,5fr)] lg:gap-7'
const mobileLabel = 'font-mono text-micro uppercase tracking-[0.06em] text-muted lg:hidden'
</script>

<template>
  <div class="border-t border-ink text-small" role="table" aria-label="Decision log">
    <div :class="[row, 'label hidden py-3 lg:grid']" role="row">
      <span role="columnheader">Date</span>
      <span role="columnheader">Decision</span>
      <span role="columnheader">Instead of</span>
      <span role="columnheader">Why</span>
    </div>
    <div v-for="item in decisions" :key="item.decision" :class="[row, 'py-4.5']" role="row">
      <span class="font-mono text-micro uppercase tracking-[0.06em] text-muted lg:pt-1" role="cell">{{ item.date }}</span>
      <span class="font-display text-serif-s text-ink" role="cell">{{ item.decision }}</span>
      <span class="text-ink-2" role="cell"><span :class="mobileLabel">Instead of: </span>{{ item.instead }}</span>
      <span class="text-ink-2" role="cell"><span :class="mobileLabel">Why: </span>{{ item.reason }}</span>
    </div>
  </div>
</template>
