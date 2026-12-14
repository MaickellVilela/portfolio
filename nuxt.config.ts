// Static site, published to GitHub Pages under /portfolio/.
// NUXT_APP_BASE_URL overrides the base path (use "/" for a custom domain).
const SITE_URL = process.env.NUXT_PUBLIC_SITE_URL || 'https://maickellvilela.github.io'
const BASE_URL = process.env.NUXT_APP_BASE_URL || '/portfolio/'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  app: {
    baseURL: BASE_URL,
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#f4f1ea' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
    },
  },
  runtimeConfig: {
    public: { siteUrl: SITE_URL },
  },
  content: {
    experimental: { sqliteConnector: 'native' },
  },
  nitro: {
    prerender: { crawlLinks: true, failOnError: true, routes: ['/'] },
  },
  devtools: { enabled: false },
  telemetry: false,
})
