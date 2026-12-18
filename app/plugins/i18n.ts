import { isPtPath, pathFor } from '~/composables/useLocale'

// Portuguese for the texts the pages are written with, keyed by the English.
// It is fetched only by readers of the Portuguese pages.
let dictionary: Record<string, string> | null = null
const ready = shallowRef(false)

export async function loadPortuguese() {
  if (!dictionary) dictionary = (await import('~~/i18n/pt-BR.json')).default as Record<string, string>
  ready.value = true
}

// Numbers written out ("eighteen years") change every year, so they are
// translated by rule and stand as {n} in the dictionary's keys.
const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty']
const uns = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove']
const dezenas = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta']
const numbers = new Map<string, string>()
for (let n = 1; n < 60; n++) {
  const en = n < 20 ? ones[n]! : tens[Math.floor(n / 10)]! + (n % 10 ? `-${ones[n % 10]}` : '')
  const pt = n < 20 ? uns[n]! : dezenas[Math.floor(n / 10)]! + (n % 10 ? ` e ${uns[n % 10]}` : '')
  numbers.set(en, pt)
}
const numberWord = new RegExp(`\\b(${[...numbers.keys()].sort((a, b) => b.length - a.length).join('|')})\\b`, 'i')
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const missed = new Set<string>()

function translate(text: string, context?: string): string {
  const key = text.replace(/\s+/g, ' ').trim()
  // "pages/work/now::Run" answers before "Run".
  const hit = (context && dictionary![`${context}::${key}`]) ?? dictionary![key]
  if (hit !== undefined) return hit
  const lower = key.toLowerCase()
  if (numbers.has(lower)) return key === lower ? numbers.get(lower)! : capital(numbers.get(lower)!)
  const match = numberWord.exec(key)
  if (match) {
    const pattern = dictionary![key.replace(numberWord, '{n}')]
    const word = numbers.get(match[1]!.toLowerCase())!
    if (pattern !== undefined) return pattern.replace('{n}', pattern.startsWith('{n}') ? capital(word) : word)
  }
  if (import.meta.server && import.meta.dev === false && process.env.I18N_COLLECT && /\p{L}{2,}/u.test(key)) missed.add(`${context ?? ''}\t${key}`)
  return text
}

export default defineNuxtPlugin(async (nuxtApp) => {
  const router = useRouter()
  const isPt = () => isPtPath(router.currentRoute.value.path)
  if (isPt()) await loadPortuguese()

  // English text in, the page's language out. Anything that is not text
  // (numbers, undefined) passes through untouched.
  const tr = <T>(value: T, context?: string): T =>
    typeof value === 'string' && isPt() && ready.value ? (translate(value, context) as T) : value
  // Keeps a link inside the language being read.
  const lp = <T>(to: T): T =>
    typeof to === 'string' && to.startsWith('/') && !to.startsWith('//') && isPt() && !to.startsWith('/thinking')
      ? (pathFor(to, 'pt-BR') as T)
      : to

  if (import.meta.server && process.env.I18N_COLLECT) {
    nuxtApp.hook('app:rendered', async () => {
      if (!missed.size) return
      const { appendFileSync } = await import('node:fs')
      appendFileSync(process.env.I18N_COLLECT!, [...missed].map((m) => JSON.stringify(m)).join('\n') + '\n')
      missed.clear()
    })
  }

  return { provide: { tr, lp } }
})
