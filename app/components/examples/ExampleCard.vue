<script setup lang="ts">
import type { ExampleMeta } from '~/components/demos/types'

defineProps<{
  example: ExampleMeta
}>()

const localePath = useLocalePath()
</script>

<template>
  <NuxtLink
    :to="localePath(`/examples/${example.id}`)"
    class="group flex flex-col justify-between rounded-2xl border border-default bg-elevated/35 p-5 transition-all hover:border-primary/60 hover:bg-elevated/70 hover:shadow-md"
  >
    <div>
      <div class="mb-3 flex flex-wrap items-center gap-1.5">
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

      <h3 class="text-base font-semibold text-highlighted group-hover:text-primary transition-colors">
        {{ $t(`examples.items.${example.id}.title`) }}
      </h3>
      <p class="mt-1.5 text-sm text-muted leading-relaxed">
        {{ $t(`examples.items.${example.id}.description`) }}
      </p>
    </div>

    <div class="mt-4 flex items-center gap-1.5 text-xs font-medium text-primary">
      <span>{{ $t('examples.openDemo') }}</span>
      <UIcon name="i-lucide-arrow-right" class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </div>
  </NuxtLink>
</template>
