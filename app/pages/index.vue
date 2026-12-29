<script setup lang="ts">
import { EXAMPLES } from '~/data/examples'

const { t } = useI18n()
const localePath = useLocalePath()
const { tag: libVersionTag } = useLibVersion()

useHead({
  title: () => t('site.tagline'),
})

const installTab = ref<'pnpm' | 'npm'>('pnpm')
const copiedInstall = ref(false)

const installCommand = computed(() =>
  installTab.value === 'pnpm'
    ? 'pnpm add three-vr-ui three'
    : 'npm install three-vr-ui three',
)

async function copyInstall() {
  await navigator.clipboard.writeText(installCommand.value)
  copiedInstall.value = true
  setTimeout(() => {
    copiedInstall.value = false
  }, 1800)
}

const highlights = computed(() => [
  { icon: 'i-lucide-layout-grid', title: t('home.highlights.layoutTitle'), desc: t('home.highlights.layoutDesc') },
  { icon: 'i-lucide-zap', title: t('home.highlights.perfTitle'), desc: t('home.highlights.perfDesc') },
  { icon: 'i-lucide-hand', title: t('home.highlights.interactionTitle'), desc: t('home.highlights.interactionDesc') },
  { icon: 'i-lucide-keyboard', title: t('home.highlights.keyboardTitle'), desc: t('home.highlights.keyboardDesc') },
  { icon: 'i-lucide-palette', title: t('home.highlights.colorTitle'), desc: t('home.highlights.colorDesc') },
  { icon: 'i-lucide-bot', title: t('home.highlights.aiTitle'), desc: t('home.highlights.aiDesc') },
])

const featuredExamples = computed(() => EXAMPLES.filter(e => e.featured && e.id !== 'hero-spatial-hud'))
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden border-b border-default bg-gradient-to-b from-sky-500/8 via-transparent to-transparent">
      <UContainer class="py-12 sm:py-16 lg:py-20">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 space-y-6">
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-highlighted leading-[1.12]">
              {{ $t('hero.title') }}
            </h1>

            <p class="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
              {{ $t('hero.subtitle') }}
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <UButton
                :to="localePath('/docs/getting-started')"
                size="lg"
                icon="i-lucide-book-open"
              >
                {{ $t('hero.getStarted') }}
              </UButton>
              <UButton
                :to="localePath('/examples')"
                color="neutral"
                variant="outline"
                size="lg"
                icon="i-lucide-boxes"
              >
                {{ $t('hero.exploreExamples') }}
              </UButton>
            </div>
          </div>

          <div class="lg:col-span-6">
            <VrDemo id="hero-spatial-hud" :height="390" :immediate="true" :compact="true" />
            <p class="mt-2 text-center text-xs text-muted">
              {{ $t('hero.interactiveHint') }}
            </p>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Highlights Grid -->
    <section class="py-14 sm:py-20 border-b border-default">
      <UContainer>
        <div class="max-w-2xl mb-10">
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted">
            {{ $t('home.highlightsTitle') }}
          </h2>
          <p class="mt-2 text-muted">
            {{ $t('home.highlightsSubtitle') }}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div
            v-for="item in highlights"
            :key="item.title"
            class="rounded-2xl border border-default bg-elevated/30 p-6 transition-colors hover:border-primary/40"
          >
            <div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <UIcon :name="item.icon" class="h-5 w-5" />
            </div>
            <h3 class="text-base font-semibold text-highlighted">
              {{ item.title }}
            </h3>
            <p class="mt-1.5 text-sm text-muted leading-relaxed">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Quick Install -->
    <section class="py-14 sm:py-16 border-b border-default bg-elevated/20">
      <UContainer class="max-w-3xl text-center">
        <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted">
          {{ $t('home.installTitle') }}
        </h2>
        <p class="mt-2 text-muted">
          {{ $t('home.installSubtitle') }}
        </p>

        <div class="mt-6 overflow-hidden rounded-2xl border border-default bg-zinc-950 text-left text-zinc-100 shadow-sm">
          <div class="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
            <div class="flex items-center gap-1">
              <UButton
                size="xs"
                :variant="installTab === 'pnpm' ? 'soft' : 'ghost'"
                :color="installTab === 'pnpm' ? 'primary' : 'neutral'"
                @click="installTab = 'pnpm'"
              >
                pnpm
              </UButton>
              <UButton
                size="xs"
                :variant="installTab === 'npm' ? 'soft' : 'ghost'"
                :color="installTab === 'npm' ? 'primary' : 'neutral'"
                @click="installTab = 'npm'"
              >
                npm
              </UButton>
            </div>
            <UButton
              color="neutral"
              variant="ghost"
              size="xs"
              :icon="copiedInstall ? 'i-lucide-check' : 'i-lucide-copy'"
              @click="copyInstall"
            >
              {{ copiedInstall ? $t('demo.copied') : $t('demo.copyCode') }}
            </UButton>
          </div>
          <pre class="p-4 text-sm overflow-x-auto"><code>{{ installCommand }}</code></pre>
        </div>
      </UContainer>
    </section>

    <!-- Featured Interactive Demos -->
    <section class="py-14 sm:py-20">
      <UContainer>
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div class="max-w-2xl">
            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-highlighted">
              {{ $t('home.featuredTitle') }}
            </h2>
            <p class="mt-2 text-muted">
              {{ $t('home.featuredSubtitle', { version: libVersionTag }) }}
            </p>
          </div>
          <UButton
            :to="localePath('/examples')"
            variant="soft"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ $t('home.viewAllExamples') }}
          </UButton>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ExamplesExampleCard
            v-for="example in featuredExamples"
            :key="example.id"
            :example="example"
          />
        </div>
      </UContainer>
    </section>
  </div>
</template>
