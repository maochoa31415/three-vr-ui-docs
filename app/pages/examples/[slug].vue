<script setup lang="ts">
import { getExampleById } from '~/data/examples'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()

const slug = computed(() => String(route.params.slug || ''))
const example = computed(() => getExampleById(slug.value))

if (!example.value) {
  throw createError({ statusCode: 404, statusMessage: 'Example not found', fatal: true })
}

useHead({
  title: () => t(`examples.items.${slug.value}.title`),
  meta: [
    { name: 'description', content: () => t(`examples.items.${slug.value}.description`) },
  ],
})
</script>

<template>
  <UContainer v-if="example" class="py-8 sm:py-12">
    <div class="mb-6">
      <UButton
        :to="localePath('/examples')"
        color="neutral"
        variant="ghost"
        size="sm"
        icon="i-lucide-arrow-left"
        class="mb-4 -ml-2"
      >
        {{ $t('examples.backToGallery') }}
      </UButton>

      <div class="flex flex-wrap items-center gap-2 mb-2">
        <UBadge
          v-for="tag in example.tags"
          :key="tag"
          color="primary"
          variant="subtle"
          size="xs"
        >
          {{ $t(`examples.categories.${tag}`) }}
        </UBadge>
      </div>

      <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted">
        {{ $t(`examples.items.${example.id}.title`) }}
      </h1>
      <p class="mt-2 text-muted max-w-2xl">
        {{ $t(`examples.items.${example.id}.description`) }}
      </p>
    </div>

    <VrDemo :id="example.id" :height="500" :immediate="true" :compact="true" />

    <div class="mt-8">
      <ExamplesExampleCodePanel :id="example.id" />
    </div>
  </UContainer>
</template>
