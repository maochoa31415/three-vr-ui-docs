# three-vr-ui-docs

Official multilingual documentation and interactive 3D showcase website for [`three-vr-ui`](https://github.com/maochoa31415/three-vr-ui).

- **Live site:** https://maochoa31415.github.io/three-vr-ui-docs/
- **Languages:** English (`en`), Español (`es`), Português (`pt`), 简体中文 (`zh-cn`)
- **Stack:** Nuxt 4 · `@nuxt/ui` v4 · `@nuxt/content` v3 · `@nuxtjs/i18n` · Three.js · `three-vr-ui`

## Development

```bash
pnpm install
pnpm dev
```

## Testing & Verification

```bash
pnpm typecheck
pnpm test
```

## Static Build (GitHub Pages)

```bash
NUXT_APP_BASE_URL=/three-vr-ui-docs/ pnpm generate
pnpm preview
```

Pushes to `main` automatically build and deploy `.output/public` via [.github/workflows/deploy.yml](./.github/workflows/deploy.yml).
