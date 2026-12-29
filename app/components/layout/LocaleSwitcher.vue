<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()

const currentLocaleName = computed(() => {
  const match = locales.value.find(item => item.code === locale.value)
  return match?.name ?? locale.value.toUpperCase()
})

const items = computed(() => [
  locales.value.map(item => ({
    label: item.name ?? item.code,
    active: item.code === locale.value,
    icon: item.code === locale.value ? 'i-lucide-check' : 'i-lucide-globe',
    onSelect: () => {
      void setLocale(item.code)
    },
  })),
])
</script>

<template>
  <UDropdownMenu :items="items" :content="{ align: 'end' }">
    <UButton
      color="neutral"
      variant="ghost"
      size="sm"
      icon="i-lucide-languages"
      :aria-label="$t('nav.language')"
    >
      <span class="hidden sm:inline">{{ currentLocaleName }}</span>
    </UButton>
  </UDropdownMenu>
</template>
