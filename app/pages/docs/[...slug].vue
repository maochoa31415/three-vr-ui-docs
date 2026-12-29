<script setup lang="ts">
definePageMeta({
  layout: false,
})

const route = useRoute()
const { locale, t } = useI18n()
const collection = useDocsCollection()

const normalizedSlug = computed(() => {
  const param = route.params.slug
  const parts = Array.isArray(param) ? param : param ? [param] : ['getting-started']
  return parts.join('/')
})

const targetPath = computed(() => {
  const prefix = locale.value === 'en' ? '/docs' : `/${locale.value}/docs`
  return `${prefix}/${normalizedSlug.value}`
})

const englishPath = computed(() => `/docs/${normalizedSlug.value}`)

const { data: docResult } = await useAsyncData(
  () => `doc-${collection.value}-${normalizedSlug.value}`,
  async () => {
    const localized = await queryCollection(collection.value).path(targetPath.value).first()
    if (localized) {
      return { page: localized, isFallback: false }
    }
    if (collection.value !== 'docs_en') {
      const fallback = await queryCollection('docs_en').path(englishPath.value).first()
      if (fallback) {
        return { page: fallback, isFallback: true }
      }
    }
    return { page: null, isFallback: false }
  },
  { watch: [collection, normalizedSlug] },
)

const page = computed(() => docResult.value?.page ?? null)
const isFallback = computed(() => docResult.value?.isFallback ?? false)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Documentation page not found', fatal: true })
}

const { data: surround } = await useAsyncData(
  () => `doc-surround-${collection.value}-${targetPath.value}`,
  () => queryCollectionItemSurroundings(collection.value, targetPath.value, {
    fields: ['title', 'description', 'path'],
  }).order('order', 'ASC'),
  { watch: [collection, targetPath] },
)

const tocLinks = computed(() => page.value?.body?.toc?.links ?? [])
const mobileTocOpen = ref(false)

const githubEditUrl = computed(() => {
  const loc = isFallback.value ? 'en' : locale.value
  const stem = page.value?.stem ?? `${loc}/${normalizedSlug.value}`
  return `https://github.com/maochoa31415/three-vr-ui-docs/edit/main/content/${stem}.md`
})

useHead({
  title: () => page.value?.title ?? t('nav.docs'),
  meta: [
    { name: 'description', content: () => page.value?.description ?? t('site.description') },
  ],
})
</script>

<template>
  <NuxtLayout name="docs">
    <article v-if="page" class="max-w-3xl">
      <UAlert
        v-if="isFallback"
        color="warning"
        variant="subtle"
        icon="i-lucide-languages"
        :title="$t('docs.fallbackTitle')"
        :description="$t('docs.fallbackBody')"
        class="mb-6"
      />

      <header class="mb-6 border-b border-default pb-6">
        <div class="mb-2 flex items-center gap-2">
          <UBadge color="primary" variant="subtle" size="xs">
            {{ $t(`docs.categories.${page.category}`) }}
          </UBadge>
          <UBadge v-if="page.badge" color="neutral" variant="outline" size="xs">
            {{ page.badge }}
          </UBadge>
        </div>
        <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-highlighted">
          {{ page.title }}
        </h1>
        <p class="mt-2.5 text-base sm:text-lg text-muted leading-relaxed">
          {{ page.description }}
        </p>
      </header>

      <!-- Mobile / Tablet collapsible TOC -->
      <div v-if="tocLinks.length > 0" class="mb-6 xl:hidden rounded-xl border border-default bg-elevated/35">
        <button
          type="button"
          class="flex w-full items-center justify-between px-4 py-2.5 text-sm font-medium text-highlighted"
          @click="mobileTocOpen = !mobileTocOpen"
        >
          <span>{{ $t('docs.onThisPage') }}</span>
          <UIcon
            name="i-lucide-chevron-down"
            class="h-4 w-4 transition-transform"
            :class="{ 'rotate-180': mobileTocOpen }"
          />
        </button>
        <ul v-if="mobileTocOpen" class="border-t border-default px-4 py-3 space-y-1.5 text-sm">
          <li v-for="link in tocLinks" :key="link.id">
            <a :href="`#${link.id}`" class="text-muted hover:text-primary" @click="mobileTocOpen = false">
              {{ link.text }}
            </a>
          </li>
        </ul>
      </div>

      <div class="docs-prose">
        <ContentRenderer :value="page" />
      </div>

      <div class="mt-10 pt-6 border-t border-default flex flex-wrap items-center justify-between gap-4 text-sm">
        <a
          :href="githubEditUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-muted hover:text-primary transition-colors"
        >
          <UIcon name="i-lucide-pencil" class="h-4 w-4" />
          <span>{{ $t('docs.editOnGithub') }}</span>
        </a>
      </div>

      <div v-if="surround && (surround[0] || surround[1])" class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <NuxtLink
          v-if="surround[0]"
          :to="surround[0].path"
          class="group rounded-xl border border-default p-4 transition-colors hover:border-primary/50"
        >
          <span class="text-xs text-muted">{{ $t('docs.previous') }}</span>
          <p class="mt-1 font-medium text-highlighted group-hover:text-primary">
            &larr; {{ surround[0].title }}
          </p>
        </NuxtLink>
        <div v-else />

        <NuxtLink
          v-if="surround[1]"
          :to="surround[1].path"
          class="group rounded-xl border border-default p-4 text-right transition-colors hover:border-primary/50"
        >
          <span class="text-xs text-muted">{{ $t('docs.next') }}</span>
          <p class="mt-1 font-medium text-highlighted group-hover:text-primary">
            {{ surround[1].title }} &rarr;
          </p>
        </NuxtLink>
      </div>
    </article>

    <template #toc>
      <div v-if="tocLinks.length > 0">
        <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
          {{ $t('docs.onThisPage') }}
        </p>
        <ul class="space-y-2 text-sm border-l border-default pl-3">
          <li v-for="link in tocLinks" :key="link.id">
            <a :href="`#${link.id}`" class="block text-muted hover:text-primary transition-colors">
              {{ link.text }}
            </a>
            <ul v-if="link.children?.length" class="mt-1.5 space-y-1 pl-3 text-xs">
              <li v-for="child in link.children" :key="child.id">
                <a :href="`#${child.id}`" class="block text-muted hover:text-primary transition-colors">
                  {{ child.text }}
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </template>
  </NuxtLayout>
</template>
