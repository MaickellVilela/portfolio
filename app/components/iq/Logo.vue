<script setup lang="ts">
// The insetIQ mark, drawn from its own outlines in the guideline colours.
// Never redrawn or recoloured beyond what the guidelines define.
import { wordInset, wordIQ } from '~/data/insetiq-mark'

withDefaults(defineProps<{ variant?: 'horizontal' | 'vertical' | 'symbol'; onDark?: boolean }>(), {
  variant: 'horizontal',
  onDark: false,
})

const box = { horizontal: '0 0 212 64', vertical: '0 0 137 118', symbol: '0 0 64 64' }
</script>

<template>
  <svg :viewBox="box[variant]" role="img" aria-label="insetIQ" focusable="false">
    <g :transform="variant === 'vertical' ? 'translate(36.5 0)' : undefined">
      <path d="M32 16H48L64 32H32Z" fill="#f97316" />
      <path d="M32 16L48 32H32Z" fill="#ffa62a" />
      <path d="M16 16V32H32V0Z" fill="#fcd34d" />
      <path d="M32 16L16 32H32Z" fill="#fde68a" />
      <path d="M16 48H32V32H0Z" fill="#0265b5" />
      <path d="M16 32L32 48V32Z" fill="#2e8fdd" />
      <path d="M48 48V32H32V64Z" fill="#73bcf8" />
      <path d="M32 48L48 32H32Z" fill="#fcd34d" />
    </g>
    <g v-if="variant !== 'symbol'" :transform="variant === 'vertical' ? 'translate(-75 62)' : undefined">
      <path :d="wordInset" :fill="onDark ? '#f1f3f8' : '#404040'" />
      <path :d="wordIQ" :fill="onDark ? '#73bcf8' : '#0265b5'" />
    </g>
  </svg>
</template>
