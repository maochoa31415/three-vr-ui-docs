<script setup lang="ts">
import { DEMO_LOADERS, DEMO_RAW_SOURCES } from '~/components/demos/registry'
import { getExampleById } from '~/data/examples'

const props = withDefaults(defineProps<{
  id: string
  height?: number | string
  immediate?: boolean
  hideToolbar?: boolean
  compact?: boolean
}>(), {
  height: 400,
  immediate: false,
  hideToolbar: false,
  compact: false,
})

const { t } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()
const assetUrl = useAssetUrl()

const containerRef = ref<HTMLElement | null>(null)
const backdropOverride = ref<boolean | null>(null)
const showCode = ref(false)
const rawCode = ref<string | null>(null)
const highlightedHtml = ref<string>('')
const copied = ref(false)

const isDark = computed(() => {
  if (backdropOverride.value !== null) return backdropOverride.value
  return colorMode.value === 'dark'
})

const exampleMeta = computed(() => getExampleById(props.id))
const demoTitle = computed(() => {
  const key = `examples.items.${props.id}.title`
  return t(key)
})

const resolvedHeight = computed(() => {
  const numeric = Number(props.height) || exampleMeta.value?.defaultHeight || 400
  return `${numeric}px`
})

const loader = DEMO_LOADERS[props.id]

const { isLoading, errorMessage, resetCamera } = useThreeViewport({
  containerRef,
  isDark,
  loadScene: async () => {
    if (!loader) {
      throw new Error(`Unknown demo scene: "${props.id}"`)
    }
    return loader()
  },
  assetUrl,
  immediate: props.immediate,
})

async function renderHighlight() {
  if (!rawCode.value) {
    highlightedHtml.value = ''
    return
  }
  highlightedHtml.value = await highlightTypeScript(rawCode.value, colorMode.value === 'dark')
}

async function toggleCode() {
  showCode.value = !showCode.value
  if (showCode.value) {
    if (rawCode.value === null) {
      const rawLoader = DEMO_RAW_SOURCES[props.id]
      if (rawLoader) {
        const mod = await rawLoader()
        rawCode.value = mod.default
      }
    }
    await renderHighlight()
  }
}

watch(() => colorMode.value, () => {
  if (showCode.value && rawCode.value) {
    void renderHighlight()
  }
})

async function copySource() {
  if (!rawCode.value) return
  await navigator.clipboard.writeText(rawCode.value)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1800)
}
</script>

<template>
  <div class="my-6 overflow-hidden rounded-2xl border border-default bg-elevated/40 shadow-sm">
    <div
      v-if="!hideToolbar"
      class="flex flex-wrap items-center justify-between gap-2 border-b border-default bg-default/80 px-3.5 py-2"
    >
      <div class="flex items-center gap-2 min-w-0">
        <span class="h-2.5 w-2.5 rounded-full bg-sky-500 shrink-0" />
        <span class="text-sm font-medium text-highlighted truncate">{{ demoTitle }}</span>
      </div>

      <div class="flex items-center gap-1">
        <UButton
          color="neutral"
          variant="ghost"
          size="xs"
          icon="i-lucide-rotate-ccw"
          :title="$t('demo.resetCamera')"
          :aria-label="$t('demo.resetCamera')"
          @click="resetCamera"
        />
        <UButton
          color="neutral"
          variant="ghost"
          size="xs"
          :icon="isDark ? 'i-lucide-sun' : 'i-lucide-moon'"
          :title="$t('demo.toggleBackdrop')"
          :aria-label="$t('demo.toggleBackdrop')"
          @click="backdropOverride = !isDark"
        />
        <UButton
          color="neutral"
          variant="ghost"
          size="xs"
          icon="i-lucide-code-2"
          @click="toggleCode"
        >
          <span class="hidden sm:inline">{{ showCode ? $t('demo.hideCode') : $t('demo.showCode') }}</span>
        </UButton>
        <UButton
          v-if="!compact"
          :to="localePath(`/examples/${id}`)"
          color="neutral"
          variant="ghost"
          size="xs"
          icon="i-lucide-maximize-2"
          :title="$t('demo.openFull')"
          :aria-label="$t('demo.openFull')"
        />
      </div>
    </div>

    <div
      class="relative w-full overflow-hidden select-none"
      :style="{ height: resolvedHeight }"
    >
      <ClientOnly>
        <div ref="containerRef" class="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing" />

        <div
          v-if="isLoading && !errorMessage"
          class="pointer-events-none absolute inset-0 flex items-center justify-center bg-default/60 backdrop-blur-xs"
        >
          <div class="flex items-center gap-2 text-sm text-muted">
            <UIcon name="i-lucide-loader-2" class="h-4 w-4 animate-spin text-primary" />
            <span>{{ $t('demo.loading') }}</span>
          </div>
        </div>

        <div
          v-if="errorMessage"
          class="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center bg-default/90"
        >
          <UIcon name="i-lucide-alert-triangle" class="h-8 w-8 text-warning" />
          <p class="font-semibold text-highlighted">
            {{ $t('demo.webglErrorTitle') }}
          </p>
          <p class="max-w-md text-sm text-muted">
            {{ $t('demo.webglErrorBody') }}
          </p>
        </div>

        <div
          v-if="!isLoading && !errorMessage"
          class="pointer-events-none absolute bottom-2.5 right-3 rounded-full bg-default/75 px-2.5 py-0.5 text-[11px] text-muted backdrop-blur-sm border border-default/60"
        >
          {{ $t('demo.dragHint') }}
        </div>

        <template #fallback>
          <div class="flex h-full w-full items-center justify-center bg-elevated/60">
            <span class="text-sm text-muted">{{ $t('demo.loading') }}</span>
          </div>
        </template>
      </ClientOnly>
    </div>

    <div v-if="showCode && rawCode" class="border-t border-default bg-default">
      <div class="flex items-center justify-between border-b border-default bg-elevated/60 px-3.5 py-1.5 text-xs text-muted">
        <span>scenes/{{ id }}.ts</span>
        <UButton
          color="neutral"
          variant="ghost"
          size="xs"
          :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
          @click="copySource"
        >
          {{ copied ? $t('demo.copied') : $t('demo.copyCode') }}
        </UButton>
      </div>
      <div
        v-if="highlightedHtml"
        class="shiki-code-viewer max-h-80 overflow-auto text-xs leading-relaxed [&>pre]:m-0 [&>pre]:p-4 [&>pre]:overflow-x-auto"
        v-html="highlightedHtml"
      />
      <pre v-else class="max-h-80 overflow-auto p-4 text-xs leading-relaxed"><code>{{ rawCode }}</code></pre>
    </div>
  </div>
</template>
