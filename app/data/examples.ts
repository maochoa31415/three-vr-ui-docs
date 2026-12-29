import type { ExampleMeta } from '~/components/demos/types'

export const EXAMPLES: ExampleMeta[] = [
  {
    id: 'hero-spatial-hud',
    category: 'interactivity',
    tags: ['interactivity', 'layout', 'styling'],
    featured: true,
    defaultHeight: 440,
  },
  {
    id: 'quick-start-card',
    category: 'layout',
    tags: ['layout', 'typography'],
    featured: false,
    defaultHeight: 360,
  },
  {
    id: 'flexbox-media-bar',
    category: 'layout',
    tags: ['layout', 'styling'],
    featured: true,
    defaultHeight: 380,
  },
  {
    id: 'grid-control-deck',
    category: 'grid',
    tags: ['grid', 'layout', 'styling'],
    featured: true,
    defaultHeight: 420,
  },
  {
    id: 'states-switcher',
    category: 'interactivity',
    tags: ['interactivity', 'styling'],
    featured: true,
    defaultHeight: 380,
  },
  {
    id: 'typography-badge',
    category: 'typography',
    tags: ['typography', 'layout'],
    featured: false,
    defaultHeight: 380,
  },
  {
    id: 'spatial-keyboard',
    category: 'keyboard',
    tags: ['keyboard', 'interactivity'],
    featured: true,
    defaultHeight: 440,
  },
  {
    id: 'gradients-clip',
    category: 'styling',
    tags: ['styling', 'layout'],
    featured: false,
    defaultHeight: 380,
  },
]

export function getExampleById(id: string): ExampleMeta | undefined {
  return EXAMPLES.find(item => item.id === id)
}
