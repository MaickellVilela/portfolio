<script setup lang="ts">
// Shows the language being read. Opening it lists both; choosing one goes to
// the same page in that language and keeps the choice for the next visit.
const props = defineProps<{ up?: boolean }>()
const route = useRoute()
const { isPt } = useLocale()
const id = useId()
const open = ref(false)
const root = ref<HTMLElement | null>(null)
const button = ref<HTMLButtonElement | null>(null)

// A page that does not exist has no other reading: the switch goes home.
const here = computed(() => (route.matched.length && !/\/404\/?$/.test(route.path) ? route.path : isPt.value ? PT_PREFIX : '/'))

const languages = computed(() => [
  { key: 'en', code: 'EN', flag: '🇺🇸', lang: 'en', name: 'English', to: pathFor(here.value, 'en'), current: !isPt.value },
  { key: 'pt', code: 'PT', flag: '🇧🇷', lang: 'pt-BR', name: 'Português', to: pathFor(here.value, 'pt-BR'), current: isPt.value },
])
const current = computed(() => languages.value.find((l) => l.current)!)

function choose(key: string) {
  try { localStorage.setItem(LANG_KEY, key) } catch { /* private mode */ }
  open.value = false
}
function close(refocus = false) {
  if (!open.value) return
  open.value = false
  if (refocus) button.value?.focus()
}
const outside = (event: Event) => { if (!root.value?.contains(event.target as Node)) close() }
onMounted(() => document.addEventListener('pointerdown', outside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', outside))
watch(() => route.fullPath, () => close())
</script>

<template>
  <div ref="root" class="language-switch relative" @keydown.esc.stop="close(true)">
    <button
      ref="button"
      class="inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-mono text-micro tracking-label whitespace-nowrap text-ink-2 uppercase hover:text-ink"
      type="button"
      :aria-expanded="open"
      :aria-controls="id"
      :aria-label="isPt ? 'Idioma: português. Mudar idioma' : 'Language: English. Change language'"
      @click="open = !open"
    >
      <span class="text-[1.05rem] leading-none" aria-hidden="true">{{ current.flag }}</span>
      <span aria-hidden="true">{{ current.code }}</span>
    </button>
    <ul
      :id="id"
      class="absolute right-0 z-50 min-w-40 border border-rule bg-paper py-1"
      :class="[open ? 'block' : 'hidden', props.up ? 'bottom-full mb-1 max-md:right-auto max-md:left-0' : 'top-full mt-1']"
    >
      <li v-for="language in languages" :key="language.key">
        <NuxtLink
          class="flex min-h-11 items-center gap-2.5 px-4 text-small whitespace-nowrap no-underline hover:text-ink"
          :class="language.current ? 'text-ink' : 'text-ink-2'"
          :to="{ path: language.to, hash: route.hash }"
          :hreflang="language.lang"
          :lang="language.lang"
          :aria-current="language.current ? 'true' : undefined"
          @click="choose(language.key)"
        >
          <span class="text-[1.05rem] leading-none" aria-hidden="true">{{ language.flag }}</span>
          <span>{{ language.name }}</span>
          <span v-if="language.current" class="ml-auto pl-3 text-accent" aria-hidden="true">●</span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
