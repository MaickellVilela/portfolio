<script setup lang="ts">
// The isometric floor of the insetIQ scenes, continued across the page so the
// 3D pieces and the layout share one ground. Decorative.
const id = useId()
</script>

<template>
  <svg class="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
    <defs>
      <pattern :id="id" width="168" height="84" patternUnits="userSpaceOnUse">
        <path d="M0 42L84 0L168 42L84 84Z" fill="none" stroke="currentColor" stroke-width="1" />
      </pattern>
      <radialGradient :id="`${id}-m`" cx="62%" cy="45%" r="75%">
        <stop offset="0" stop-color="#fff" stop-opacity="0.9" />
        <stop offset="1" stop-color="#fff" stop-opacity="0.15" />
      </radialGradient>
      <mask :id="`${id}-mask`"><rect width="100%" height="100%" :fill="`url(#${id}-m)`" /></mask>
    </defs>
    <rect width="100%" height="100%" :fill="`url(#${id})`" :mask="`url(#${id}-mask)`" opacity="0.22" />
  </svg>
</template>
