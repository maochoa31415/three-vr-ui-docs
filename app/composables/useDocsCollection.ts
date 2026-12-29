export type DocsCollectionName = 'docs_en' | 'docs_es' | 'docs_pt' | 'docs_zh_cn'

const LOCALE_TO_COLLECTION: Record<string, DocsCollectionName> = {
  'en': 'docs_en',
  'es': 'docs_es',
  'pt': 'docs_pt',
  'zh-cn': 'docs_zh_cn',
}

export function getDocsCollectionForLocale(locale: string): DocsCollectionName {
  return LOCALE_TO_COLLECTION[locale] ?? 'docs_en'
}

export function useDocsCollection() {
  const { locale } = useI18n()
  return computed<DocsCollectionName>(() => getDocsCollectionForLocale(locale.value))
}
