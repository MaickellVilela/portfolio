import { site } from '~/data/site'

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
  const url = `${base}${page.path === '/' ? '/' : `${page.path}/`}`
  const image = `${base}/${page.image ?? 'og/default.png'}`
  const imageAlt = page.imageAlt ?? `${site.name}. ${site.role}.`
  const fullTitle = page.path === '/' ? page.title : `${page.title} · ${site.name}`

  useSeoMeta({
    title: fullTitle,
    description: page.description,
    author: site.name,
    ogTitle: fullTitle,
    ogDescription: page.description,
    ogType: page.type ?? 'website',
    ogUrl: url,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: imageAlt,
    ogSiteName: site.name,
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: page.description,
    twitterImage: image,
    twitterImageAlt: imageAlt,
  })

  useHead({ link: [{ rel: 'canonical', href: url }] })

  return { url, image }
}
