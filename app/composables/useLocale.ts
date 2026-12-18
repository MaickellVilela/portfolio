// The site is written in English. Portuguese lives under /pt-br/ as a second
// reading of the same pages: same components, text looked up at render time.
export const PT_PREFIX = '/pt-br'
export const LANG_KEY = 'portfolio-lang'

export type Locale = 'en' | 'pt-BR'

export const isPtPath = (path: string) => path === PT_PREFIX || path.startsWith(`${PT_PREFIX}/`)

// The path of a page without its language prefix.
export const barePath = (path: string) => (isPtPath(path) ? path.slice(PT_PREFIX.length) || '/' : path)

// The same page in a given language.
export const pathFor = (path: string, locale: Locale) => {
  const bare = barePath(path)
  return locale === 'pt-BR' ? `${PT_PREFIX}${bare === '/' ? '/' : bare}` : bare
}

export function useLocale() {
  const route = useRoute()
  const locale = computed<Locale>(() => (isPtPath(route.path) ? 'pt-BR' : 'en'))
  return { locale, isPt: computed(() => locale.value === 'pt-BR') }
}
