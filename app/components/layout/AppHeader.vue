<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { tag: libVersionTag } = useLibVersion()

const mobileOpen = ref(false)

const navLinks = computed(() => [
  {
    label: t('nav.docs'),
    to: localePath('/docs/getting-started'),
    active: route.path.includes('/docs/'),
  },
  {
    label: t('nav.examples'),
    to: localePath('/examples'),
    active: route.path.includes('/examples'),
  },
  {
    label: t('nav.api'),
    to: localePath('/docs/api-reference'),
    active: route.path.endsWith('/docs/api-reference'),
  },
])

watch(() => route.fullPath, () => {
  mobileOpen.value = false
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-default bg-default/80 backdrop-blur-md">
    <UContainer class="flex h-16 items-center justify-between gap-3">
      <div class="flex items-center gap-6">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-2.5 font-semibold tracking-tight text-highlighted">
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-sm">
            <UIcon name="i-lucide-box" class="h-4.5 w-4.5" />
          </span>
          <span class="text-base">three-vr-ui</span>
          <UBadge color="primary" variant="subtle" size="xs" class="hidden sm:inline-flex">
            {{ libVersionTag }}
          </UBadge>
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-1" aria-label="Main navigation">
          <UButton
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :color="link.active ? 'primary' : 'neutral'"
            :variant="link.active ? 'soft' : 'ghost'"
            size="sm"
          >
            {{ link.label }}
          </UButton>
        </nav>
      </div>

      <div class="flex items-center gap-1.5">
        <UContentSearchButton
          :label="$t('nav.search')"
          :collapsed="false"
          class="hidden lg:inline-flex w-52"
        />
        <UContentSearchButton
          :collapsed="true"
          class="lg:hidden"
        />

        <LayoutLocaleSwitcher />

        <UColorModeButton :aria-label="$t('nav.theme')" />

        <UButton
          to="https://github.com/maochoa31415/three-vr-ui"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-simple-icons-github"
          :aria-label="$t('nav.github')"
          class="hidden sm:inline-flex"
        />

        <UButton
          color="neutral"
          variant="ghost"
          size="sm"
          icon="i-lucide-menu"
          :aria-label="$t('nav.menu')"
          class="md:hidden"
          @click="mobileOpen = true"
        />
      </div>
    </UContainer>

    <USlideover v-model:open="mobileOpen" side="right" :title="$t('site.name')">
      <template #body>
        <div class="flex flex-col gap-2">
          <UButton
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :color="link.active ? 'primary' : 'neutral'"
            :variant="link.active ? 'soft' : 'ghost'"
            block
            class="justify-start"
          >
            {{ link.label }}
          </UButton>

          <USeparator class="my-3" />

          <slot name="mobile-extra" />

          <div class="mt-2 flex items-center gap-2">
            <UButton
              to="https://github.com/maochoa31415/three-vr-ui"
              target="_blank"
              rel="noopener noreferrer"
              color="neutral"
              variant="outline"
              icon="i-simple-icons-github"
              size="sm"
            >
              GitHub
            </UButton>
            <UButton
              to="https://www.npmjs.com/package/three-vr-ui"
              target="_blank"
              rel="noopener noreferrer"
              color="neutral"
              variant="outline"
              icon="i-simple-icons-npm"
              size="sm"
            >
              npm
            </UButton>
          </div>
        </div>
      </template>
    </USlideover>
  </header>
</template>
