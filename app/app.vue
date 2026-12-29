<script setup lang="ts">
const { locale, t } = useI18n()
const collection = useDocsCollection()

useHead(() => ({
  htmlAttrs: {
    lang: locale.value,
  },
  meta: [
    { name: 'description', content: t('site.description') },
  ],
}))

const { data: searchFiles } = await useAsyncData(
  () => `search-sections-${collection.value}`,
  () => queryCollectionSearchSections(collection.value),
  { watch: [collection] },
)

const { data: searchNav } = await useAsyncData(
  () => `search-nav-${collection.value}`,
  () => queryCollectionNavigation(collection.value),
  { watch: [collection] },
)
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator color="#0ea5e9" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <ClientOnly>
      <UContentSearch
        :files="searchFiles ?? []"
        :navigation="searchNav ?? []"
        :placeholder="$t('nav.search')"
        :fuse="{ resultLimit: 24 }"
      />
    </ClientOnly>
  </UApp>
</template>
