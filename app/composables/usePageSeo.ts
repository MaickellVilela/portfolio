import { site } from '~/data/site'
import type { Locale } from '~/composables/useLocale'

interface PageSeo {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  type?: 'website' | 'article' | 'profile'
}

// Title, description, canonical URL and social cards for one page.
export function usePageSeo(page: PageSeo) {
  const config = useRuntimeConfig()
  const base = `${config.public.siteUrl}${config.app.baseURL}`.replace(/\/$/, '')
  const { $tr } = useNuxtApp()
  const { locale, isPt } = useLocale()
  // Each language has its own address and names the other as its alternate.
  const address = (lang: Locale) => `${base}${pathFor(page.path, lang) === '/' ? '/' : `${pathFor(page.path, lang).replace(/\/$/, '')}/`}`
  const url = address(locale.value)
  const image = `${base}/${page.image ?? 'og/default.jpg'}`
  const imageAlt = $tr(page.imageAlt ?? `${site.name}. ${site.role}.`)
  const title = $tr(page.title)
  const description = $tr(page.description)
  const fullTitle = page.path === '/' ? title : `${title} · ${site.name}`

  useSeoMeta({
    title: fullTitle,
    description,
    author: site.name,
    ogTitle: fullTitle,
    ogDescription: description,
    ogType: page.type ?? 'website',
    ogUrl: url,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: imageAlt,
    ogSiteName: site.name,
    ogLocale: isPt.value ? 'pt_BR' : 'en_US',
    ogLocaleAlternate: isPt.value ? 'en_US' : 'pt_BR',
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: description,
    twitterImage: image,
    twitterImageAlt: imageAlt,
  })

  useHead({
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hreflang: 'en', href: address('en') },
      { rel: 'alternate', hreflang: 'pt-BR', href: address('pt-BR') },
      { rel: 'alternate', hreflang: 'x-default', href: address('en') },
    ],
  })

  return { url, image }
}
