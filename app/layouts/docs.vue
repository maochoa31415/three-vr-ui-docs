<script setup lang="ts">
const collection = useDocsCollection()
const { t } = useI18n()
const route = useRoute()

const { data: docsList } = await useAsyncData(
  () => `docs-sidebar-${collection.value}`,
  () => queryCollection(collection.value).order('order', 'ASC').all(),
  { watch: [collection] },
)

const groupedNav = computed(() => {
  const items = docsList.value ?? []
  const order: Array<'guide' | 'advanced' | 'reference'> = ['guide', 'advanced', 'reference']
  return order
    .map(cat => ({
      category: cat,
      label: t(`docs.categories.${cat}`),
      items: items.filter(doc => doc.category === cat),
    }))
    .filter(group => group.items.length > 0)
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-default text-default">
    <LayoutAppHeader>
      <template #mobile-extra>
        <div v-for="group in groupedNav" :key="group.category" class="mb-3">
          <p class="px-2 mb-1 text-xs font-semibold uppercase tracking-wider text-muted">
            {{ group.label }}
          </p>
          <div class="flex flex-col gap-0.5">
            <UButton
              v-for="doc in group.items"
              :key="doc.path"
              :to="doc.path"
              :color="route.path === doc.path ? 'primary' : 'neutral'"
              :variant="route.path === doc.path ? 'soft' : 'ghost'"
              size="sm"
              block
              class="justify-start"
            >
              {{ doc.title }}
            </UButton>
          </div>
        </div>
      </template>
    </LayoutAppHeader>

    <UContainer class="flex-1 w-full">
      <div class="grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)_220px] gap-8 py-8">
        <aside class="hidden md:block">
          <nav class="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 space-y-6" aria-label="Documentation navigation">
            <div v-for="group in groupedNav" :key="group.category">
              <p class="px-2.5 mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                {{ group.label }}
              </p>
              <ul class="space-y-1">
                <li v-for="doc in group.items" :key="doc.path">
                  <NuxtLink
                    :to="doc.path"
                    class="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors"
                    :class="route.path === doc.path
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-muted hover:text-highlighted hover:bg-elevated/60'"
                  >
                    <span class="truncate">{{ doc.title }}</span>
                    <UBadge v-if="doc.badge" color="primary" variant="subtle" size="xs">
                      {{ doc.badge }}
                    </UBadge>
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </nav>
        </aside>

        <main class="min-w-0">
          <slot />
        </main>

        <aside class="hidden xl:block">
          <div class="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
            <slot name="toc" />
          </div>
        </aside>
      </div>
    </UContainer>

    <LayoutAppFooter />
  </div>
</template>
