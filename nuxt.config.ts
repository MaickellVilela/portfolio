import { existsSync, readdirSync, readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import type { NuxtPage } from 'nuxt/schema'
import { translateTemplates } from './i18n/transform.mjs'

// Static site, published to GitHub Pages under /portfolio/.
// NUXT_APP_BASE_URL overrides the base path (use "/" for a custom domain).
const SITE_URL = process.env.NUXT_PUBLIC_SITE_URL || 'https://maickellvilela.github.io'
const BASE_URL = process.env.NUXT_APP_BASE_URL || '/portfolio/'

// The Thinking section is built only when at least one article is published
// (a file in content/thinking without `draft: true`).
const thinkingDir = new URL('./content/thinking', import.meta.url).pathname
const hasPublishedArticles =
  existsSync(thinkingDir) &&
  readdirSync(thinkingDir)
    .filter((file) => file.endsWith('.md'))
    .some((file) => !/^draft:\s*true\s*$/m.test(readFileSync(`${thinkingDir}/${file}`, 'utf8')))

// First visit: a browser set to Portuguese opens the Portuguese pages. A
// choice made with the switch is kept and wins; search engines and anyone
// else stay on the address they asked for.
const LANGUAGE_SCRIPT = `(function(){try{var b=${JSON.stringify(BASE_URL)},p=location.pathname;if(p.indexOf(b)!==0)return;var r=p.slice(b.length);if(/^(pt-br|thinking)(\\/|$)/.test(r)||/\\.[a-z0-9]+$/i.test(r))return;var s=localStorage.getItem('portfolio-lang');if(s==='en')return;if(s==='pt'||/^pt\\b/i.test((navigator.languages&&navigator.languages[0])||navigator.language||''))location.replace(b+'pt-br/'+r+location.search+location.hash)}catch(e){}})()`

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  vite: { plugins: [translateTemplates(), tailwindcss()] },
  hooks: {
    // Every page also answers under /pt-br/, read in Portuguese.
    'pages:extend'(pages) {
      const clone = (page: NuxtPage): NuxtPage => ({
        ...page,
        name: page.name && `pt-br___${page.name}`,
        path: page.path.startsWith('/') ? `/pt-br${page.path === '/' ? '' : page.path}` : page.path,
        children: page.children?.map(clone),
      })
      pages.push(...pages.filter((page) => !page.path.startsWith('/thinking') && page.path !== '/404').map(clone))
    },
  },
  app: {
    baseURL: BASE_URL,
    head: {
      htmlAttrs: { lang: 'en' },
      script: [{ key: 'language', tagPriority: 'critical', innerHTML: LANGUAGE_SCRIPT }],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0b1f18' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: `${BASE_URL}favicon.svg` },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${BASE_URL}favicon-32x32.png` },
        { rel: 'apple-touch-icon', sizes: '180x180', href: `${BASE_URL}apple-touch-icon.png` },
        { rel: 'manifest', href: `${BASE_URL}site.webmanifest` },
        { rel: 'alternate', type: 'text/plain', title: 'Profile for AI assistants', href: `${BASE_URL}llms.txt` },
      ],
    },
  },
  runtimeConfig: {
    public: { siteUrl: SITE_URL, thinkingPublished: hasPublishedArticles },
  },
  content: {
    experimental: { sqliteConnector: 'native' },
    // Headings are not links: the pages are short and the anchors add noise.
    build: { markdown: { toc: { depth: 2 } } },
    renderer: { anchorLinks: false },
  },
  // Links match the published addresses (GitHub Pages serves directories), avoiding a redirect per click.
  experimental: { defaults: { nuxtLink: { trailingSlash: 'append' } } },
  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: ['/', '/404', '/llms.txt', '/llms-full.txt', '/robots.txt'],
      ignore: hasPublishedArticles ? [] : ['/thinking'],
    },
  },
  // The stylesheet travels inside the page, so first paint does not wait for a second request.
  features: { inlineStyles: true },
  devtools: { enabled: false },
  telemetry: false,
})
