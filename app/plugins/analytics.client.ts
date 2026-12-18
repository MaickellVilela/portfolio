// Google Analytics (GA4), the same property the site used before the rebuild.
// It runs only on the published address, so local previews are not counted,
// and it loads when the browser is idle, after the page has been shown.
// Page views on navigation inside the site come from GA4's own history
// tracking (enhanced measurement), so none are sent by hand here.
const MEASUREMENT_ID = 'G-DD7JM5Y65J'
const PUBLISHED_HOSTS = ['maickellvilela.github.io']

export default defineNuxtPlugin(() => {
  if (!PUBLISHED_HOSTS.includes(location.hostname)) return

  const w = window as typeof window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
  w.dataLayer = w.dataLayer ?? []
  // gtag reads the `arguments` object itself, so this cannot be an arrow function.
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments)
  }
  w.gtag('js', new Date())
  w.gtag('config', MEASUREMENT_ID)

  const load = () => {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
    document.head.appendChild(script)
  }
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 4000 })
  else setTimeout(load, 1500)
})
