// Lists the text every component shows and says what the Portuguese file is missing.
//   node i18n/extract.mjs            report
//   node i18n/extract.mjs --write    also write i18n/work/<file>.json (text per file, for translating)
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, relative } from 'node:path'
import { transformSfc } from './transform.mjs'

const root = new URL('..', import.meta.url).pathname
const files = []
const walk = (dir) => { for (const f of readdirSync(dir)) { const p = join(dir, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.vue') && files.push(p) } }
walk(join(root, 'app'))
const dictPath = join(root, 'i18n/pt-BR.json')
const dict = existsSync(dictPath) ? JSON.parse(readFileSync(dictPath, 'utf8')) : {}
const runtimePath = join(root, 'i18n/work/_runtime.json')
const runtime = existsSync(runtimePath) ? JSON.parse(readFileSync(runtimePath, 'utf8')) : []

let total = 0, words = 0, missing = 0
const seen = new Map()
const props = new Map()
for (const file of files.sort()) {
  const rel = relative(join(root, 'app'), file)
  const found = transformSfc(readFileSync(file, 'utf8'), file, { collect: true }) ?? []
  const texts = [...new Set(found.map((f) => f.text))]
  for (const f of found) if (f.where !== 'text') props.set(f.where, (props.get(f.where) ?? 0) + 1)
  for (const t of texts) { if (!seen.has(t)) seen.set(t, []); seen.get(t).push(rel) }
  total += texts.length; words += texts.join(' ').split(/\s+/).length
  const lack = texts.filter((t) => !(t in dict))
  missing += lack.length
  if (process.argv.includes('--write') && texts.length) {
    const target = join(root, 'i18n/work', rel.replace(/[\/]/g, '__').replace(/\.vue$/, '.json'))
    mkdirSync(join(root, 'i18n/work'), { recursive: true })
    writeFileSync(target, JSON.stringify(Object.fromEntries(texts.map((t) => [t, dict[t] ?? ''])), null, 1))
  }
  if (lack.length && process.argv.includes('--list')) console.log(`\n${rel}\n` + lack.map((t) => '  ' + t).join('\n'))
}
const runtimeLack = runtime.filter((t) => !(t in dict))
console.log(`${files.length} components, ${seen.size} different texts (${words} words) in templates; ${missing} template texts and ${runtimeLack.length} data texts without Portuguese`)
if (process.argv.includes('--props')) console.log([...props].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n}\t${k}`).join('\n'))
if (process.argv.includes('--list') && runtimeLack.length) console.log('\ndata\n' + runtimeLack.map((t) => '  ' + t).join('\n'))
