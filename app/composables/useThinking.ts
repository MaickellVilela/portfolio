// Articles marked `draft: true` exist only in development. The Thinking link
// joins the navigation once at least one article is published.
export async function useThinking() {
  const showDrafts = import.meta.dev

  const { data } = await useAsyncData('thinking-list', () =>
    queryCollection('thinking').order('date', 'DESC').all(),
  )

  const articles = computed(() =>
    (data.value ?? []).filter((article) => showDrafts || !article.draft),
  )
  const hasPublished = computed(() => (data.value ?? []).some((article) => !article.draft))

  return { articles, hasPublished, showDrafts }
}
