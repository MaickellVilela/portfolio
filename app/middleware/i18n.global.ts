import { loadPortuguese } from '~/plugins/i18n'

// Moving into Portuguese waits for the dictionary, so the page never shows half translated.
export default defineNuxtRouteMiddleware(async (to) => {
  if (isPtPath(to.path)) await loadPortuguese()
})
