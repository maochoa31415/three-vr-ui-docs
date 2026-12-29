<script setup lang="ts">
import type { DemoCategory } from '~/components/demos/types'
import { EXAMPLES } from '~/data/examples'

const { t } = useI18n()
const { tag: libVersionTag } = useLibVersion()

useHead({
  title: () => t('examples.title'),
})

const categories: DemoCategory[] = ['layout', 'grid', 'typography', 'interactivity', 'keyboard', 'styling']
const activeCategory = ref<DemoCategory | 'all'>('all')

const filteredExamples = computed(() => {
  if (activeCategory.value === 'all') return EXAMPLES
  return EXAMPLES.filter(item => item.tags.includes(activeCategory.value as DemoCategory))
})
</script>

<template>
  <UContainer class="py-10 sm:py-14">
    <div class="max-w-2xl mb-8">
      <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-highlighted">
        {{ $t('examples.title') }}
      </h1>
      <p class="mt-2.5 text-base sm:text-lg text-muted">
        {{ $t('examples.subtitle', { version: libVersionTag }) }}
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-2 mb-8">
      <UButton
        size="sm"
        :color="activeCategory === 'all' ? 'primary' : 'neutral'"
        :variant="activeCategory === 'all' ? 'solid' : 'outline'"
        @click="activeCategory = 'all'"
      >
        {{ $t('examples.all') }} ({{ EXAMPLES.length }})
      </UButton>
      <UButton
        v-for="cat in categories"
        :key="cat"
        size="sm"
        :color="activeCategory === cat ? 'primary' : 'neutral'"
        :variant="activeCategory === cat ? 'solid' : 'outline'"
        @click="activeCategory = cat"
      >
        {{ $t(`examples.categories.${cat}`) }}
      </UButton>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <ExamplesExampleCard
        v-for="example in filteredExamples"
        :key="example.id"
        :example="example"
      />
    </div>
  </UContainer>
</template>
