<script setup lang="ts">
import { DEMO_RAW_SOURCES } from '~/components/demos/registry'

const props = defineProps<{
  id: string
}>()

const colorMode = useColorMode()
const code = ref<string>('')
const highlightedHtml = ref<string>('')
const copied = ref(false)

async function renderHighlight() {
  if (!code.value) {
    highlightedHtml.value = ''
    return
  }
  highlightedHtml.value = await highlightTypeScript(code.value, colorMode.value === 'dark')
}

async function loadSource(id: string) {
  const loader = DEMO_RAW_SOURCES[id]
  if (!loader) {
    code.value = ''
    highlightedHtml.value = ''
    return
  }
  const mod = await loader()
  code.value = mod.default
  await renderHighlight()
}

await loadSource(props.id)

watch(() => props.id, (nextId) => {
  void loadSource(nextId)
})

watch(() => colorMode.value, () => {
  if (code.value) {
    void renderHighlight()
  }
})

async function copyCode() {
  if (!code.value) return
  await navigator.clipboard.writeText(code.value)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1800)
}
</script>

<template>
  <div class="overflow-hidden rounded-2xl border border-default bg-default">
    <div class="flex items-center justify-between border-b border-default bg-elevated/60 px-4 py-2.5">
      <div class="flex items-center gap-2 text-xs text-muted">
        <UIcon name="i-lucide-file-code-2" class="h-4 w-4 text-primary" />
        <span>{{ $t('examples.sourceCode') }} · scenes/{{ id }}.ts</span>
      </div>
      <UButton
        color="neutral"
        variant="ghost"
        size="xs"
        :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
        @click="copyCode"
      >
        {{ copied ? $t('demo.copied') : $t('demo.copyCode') }}
      </UButton>
    </div>
    <div
      v-if="highlightedHtml"
      class="shiki-code-viewer max-h-[540px] overflow-auto text-xs sm:text-sm leading-relaxed [&>pre]:m-0 [&>pre]:p-4 [&>pre]:overflow-x-auto"
      v-html="highlightedHtml"
    />
    <pre v-else class="max-h-[540px] overflow-auto p-4 text-xs sm:text-sm leading-relaxed"><code>{{ code }}</code></pre>
  </div>
</template>
