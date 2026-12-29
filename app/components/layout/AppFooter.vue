<template>
  <footer class="border-t border-default bg-default/60">
    <UContainer class="flex flex-col sm:flex-row items-center justify-between gap-4 py-8 text-sm text-muted">
      <div class="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
        <span class="font-medium text-highlighted">three-vr-ui</span>
        <span>{{ $t('footer.license') }}</span>
      </div>

      <div class="flex items-center gap-4">
        <span>{{ $t('footer.builtWith') }}</span>
        <a
          href="https://github.com/maochoa31415/three-vr-ui"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-highlighted transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.npmjs.com/package/three-vr-ui"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-highlighted transition-colors"
        >
          npm
        </a>
      </div>
    </UContainer>
  </footer>
</template>
