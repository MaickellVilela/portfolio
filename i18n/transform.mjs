// Translation without touching the pages.
//
// The pages are written in English, in their templates. Before Vue compiles a
// component, this rewrites its template so that every piece of visible text,
// every text attribute and every internal link goes through two helpers:
//
//   $tr(text)  returns the Portuguese for an English string on a /pt-br/ page,
//              and the string itself everywhere else (or when it has no
//              translation yet), so English stays the single source.
//   $lp(path)  keeps a link inside the language the reader is in.
//
// The same walk, in `collect` mode, lists every string a file shows; that is
// what i18n/extract.mjs uses to say which translations are missing.
import { parse as parseSfc } from '@vue/compiler-sfc'
import { parse as parseTemplate } from '@vue/compiler-dom'
import MagicString from 'magic-string'

const ELEMENT = 1, TEXT = 2, INTERPOLATION = 5, ATTRIBUTE = 6, DIRECTIVE = 7

// Attributes that are read or announced, on plain elements.
const TEXT_ATTRS = new Set(['alt', 'aria-label', 'aria-description', 'title', 'placeholder', 'data-ruler'])
// Static props of components that never carry text.
const SKIP_PROPS = new Set([
  'class', 'style', 'id', 'key', 'ref', 'is', 'slot', 'to', 'href', 'src', 'srcset', 'sizes', 'poster', 'type', 'as', 'tag',
  'kind', 'variant', 'tone', 'theme', 'size', 'loading', 'decoding', 'fetchpriority', 'width', 'height', 'target', 'rel',
  'role', 'lang', 'dir', 'for', 'value', 'number', 'slug', 'file', 'icon', 'align', 'side', 'mode', 'ratio', 'tabindex',
  'after', 'layout', 'address', 'name', 'seed',
])
const RAW_TAGS = new Set(['pre', 'code', 'script', 'style', 'textarea'])

const hasLetters = (s) => /\p{L}{2,}/u.test(s)
export const contextOf = (file) => file.replace(/^.*\/app\//, '').replace(/\.vue$/, '')
export const normalise = (s) => s.replace(/\s+/g, ' ').trim()

// A JS string literal that is safe both inside {{ }} and inside a '…' attribute.
const UNSAFE = new RegExp('[<>&{}\'' + String.fromCharCode(0x2028, 0x2029) + ']', 'g')
const literal = (s) => JSON.stringify(s).replace(UNSAFE, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))

export function transformSfc(code, file, { collect } = {}) {
  const { descriptor } = parseSfc(code, { filename: file, sourceMap: false, ignoreEmpty: false })
  const block = descriptor.template
  if (!block || block.lang) return null
  const base = block.loc.start.offset
  const ast = parseTemplate(block.content, { comments: false })
  const out = new MagicString(code)
  const found = []
  // Where the text sits, so one English word can read differently on two pages.
  // In backticks: it is also written inside attributes quoted either way.
  const ctx = '`' + contextOf(file).replace(/[`$\\]/g, '') + '`'
  const note = (text, where) => { if (collect) found.push({ text: normalise(text), where }) }

  const visit = (node, raw) => {
    if (node.type === TEXT) {
      if (raw || !hasLetters(node.content)) return
      const source = node.loc.source
      note(node.content, 'text')
      out.overwrite(base + node.loc.start.offset, base + node.loc.end.offset,
        `${/^\s/.test(source) ? ' ' : ''}{{ $tr(${literal(normalise(node.content))}, ${ctx}) }}${/\s$/.test(source) ? ' ' : ''}`)
      return
    }
    if (node.type === INTERPOLATION) {
      if (raw) return
      const exp = node.content
      out.overwrite(base + exp.loc.start.offset, base + exp.loc.end.offset, `$tr(${exp.loc.source}, ${ctx})`)
      return
    }
    if (node.type === ELEMENT) {
      const isRaw = raw || RAW_TAGS.has(node.tag) || node.props.some((p) => p.type === DIRECTIVE && p.name === 'pre')
      const isComponent = node.tagType === 1
      const isLink = node.tag === 'NuxtLink' || node.tag === 'nuxt-link'
      if (!isRaw) for (const prop of node.props) {
        if (prop.type === ATTRIBUTE && prop.value) {
          const value = prop.value.content
          const start = base + prop.loc.start.offset, end = base + prop.loc.end.offset
          if (isLink && prop.name === 'to') out.overwrite(start, end, `:to='$lp(${literal(value)})'`)
          else if (hasLetters(value) && (isComponent ? !SKIP_PROPS.has(prop.name) && !prop.name.startsWith('data-') && !prop.name.startsWith('aria-hidden') : TEXT_ATTRS.has(prop.name))) {
            note(value, `${node.tag} ${prop.name}`)
            out.overwrite(start, end, `:${prop.name}='$tr(${literal(normalise(value))}, ${ctx})'`)
          }
        }
        else if (prop.type === DIRECTIVE && prop.name === 'bind' && prop.arg?.isStatic && prop.exp) {
          const name = prop.arg.content
          const start = base + prop.exp.loc.start.offset, end = base + prop.exp.loc.end.offset
          if (isLink && name === 'to') out.overwrite(start, end, `$lp(${prop.exp.loc.source})`)
          else if (!isComponent && TEXT_ATTRS.has(name)) out.overwrite(start, end, `$tr(${prop.exp.loc.source}, ${ctx})`)
        }
      }
      for (const child of node.children ?? []) visit(child, isRaw)
      return
    }
    for (const child of node.children ?? []) visit(child, raw)
    for (const branch of node.branches ?? []) visit(branch, raw)
  }
  visit(ast, false)
  return collect ? found : { code: out.toString(), map: out.generateMap({ hires: true, source: file }) }
}

// Vite plugin: runs before the Vue compiler, on the app's own components.
export function translateTemplates() {
  return {
    name: 'portfolio:translate-templates',
    enforce: 'pre',
    transform(code, id) {
      const [file, query] = id.split('?')
      if (query || !file.endsWith('.vue') || !file.includes('/app/')) return null
      return transformSfc(code, file)
    },
  }
}
