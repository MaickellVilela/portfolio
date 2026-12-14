<script setup lang="ts">
import { navigation, site } from '~/data/site'

const route = useRoute()
const open = ref(false)
const toggle = ref<HTMLButtonElement | null>(null)

// Escape closes the menu and returns focus to the control that opened it.
function close() {
  if (!open.value) return
  open.value = false
  toggle.value?.focus()
}
const hasPublished = useRuntimeConfig().public.thinkingPublished

// Thinking joins the navigation once there is something to read.
const items = computed(() =>
  hasPublished
    ? [...navigation.slice(0, 2), { label: 'Thinking', to: '/thinking' }, ...navigation.slice(2)]
    : navigation,
)

const path = computed(() => route.path.replace(/\/$/, '') || '/')
const isCurrent = (to: string) => path.value === to || path.value.startsWith(`${to}/`)

watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <header
    class="theme-pine sticky top-0 z-50 border-b border-rule print:hidden"
    @keydown.esc="close"
  >
    <div class="wrap flex min-h-15 flex-wrap items-center justify-between gap-x-6">
      <NuxtLink
        class="py-2 font-display text-[1.375rem] font-bold tracking-[-0.01em] no-underline [font-stretch:80%]"
        to="/"
        :aria-current="path === '/' ? 'page' : undefined"
      >
        {{ site.name }}
      </NuxtLink>

      <button
        ref="toggle"
        class="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-ink px-4 text-small font-medium md:hidden"
        type="button"
        :aria-expanded="open"
        aria-controls="site-nav"
        @click="open = !open"
      >
        {{ open ? 'Close' : 'Menu' }}
      </button>

      <nav
        id="site-nav"
        class="basis-full pb-4 md:block md:basis-auto md:pb-0"
        :class="open ? 'block' : 'hidden'"
        aria-label="Primary"
      >
        <ul class="flex flex-col border-t border-rule md:flex-row md:gap-[clamp(1rem,2.4vw,2.25rem)] md:border-0">
          <li v-for="item in items" :key="item.to">
            <NuxtLink
              :to="item.to"
              :aria-current="isCurrent(item.to) ? 'page' : undefined"
              class="nav-link block whitespace-nowrap border-b border-rule py-3.5 text-lg text-ink-2 no-underline hover:text-ink md:inline-block md:border-transparent md:py-2.5 md:font-mono md:text-micro md:tracking-label md:uppercase md:hover:border-ink"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* The current page is marked by a bar as well as by colour. */
.nav-link[aria-current='page'] {
  color: var(--ink);
  box-shadow: inset 3px 0 0 var(--accent);
  padding-left: 0.75rem;
}

@media (min-width: 48rem) {
  .nav-link[aria-current='page'] {
    box-shadow: none;
    padding-left: 0;
    border-bottom-color: var(--accent);
  }
}
</style>
