import type { DemoModule } from './types'

export const DEMO_LOADERS: Record<string, () => Promise<DemoModule>> = {
  'hero-spatial-hud': () => import('./scenes/hero-spatial-hud'),
  'quick-start-card': () => import('./scenes/quick-start-card'),
  'flexbox-media-bar': () => import('./scenes/flexbox-media-bar'),
  'grid-control-deck': () => import('./scenes/grid-control-deck'),
  'states-switcher': () => import('./scenes/states-switcher'),
  'typography-badge': () => import('./scenes/typography-badge'),
  'spatial-keyboard': () => import('./scenes/spatial-keyboard'),
  'gradients-clip': () => import('./scenes/gradients-clip'),
}

export const DEMO_RAW_SOURCES: Record<string, () => Promise<{ default: string }>> = {
  'hero-spatial-hud': () => import('./scenes/hero-spatial-hud.ts?raw'),
  'quick-start-card': () => import('./scenes/quick-start-card.ts?raw'),
  'flexbox-media-bar': () => import('./scenes/flexbox-media-bar.ts?raw'),
  'grid-control-deck': () => import('./scenes/grid-control-deck.ts?raw'),
  'states-switcher': () => import('./scenes/states-switcher.ts?raw'),
  'typography-badge': () => import('./scenes/typography-badge.ts?raw'),
  'spatial-keyboard': () => import('./scenes/spatial-keyboard.ts?raw'),
  'gradients-clip': () => import('./scenes/gradients-clip.ts?raw'),
}
