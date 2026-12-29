import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { EXAMPLES } from '../app/data/examples'
import { DEMO_LOADERS, DEMO_RAW_SOURCES } from '../app/components/demos/registry'

describe('examples registry', () => {
  it('every example in EXAMPLES has a scene loader, raw source loader, and scene file', () => {
    expect(EXAMPLES.length).toBeGreaterThanOrEqual(8)

    for (const example of EXAMPLES) {
      expect(typeof DEMO_LOADERS[example.id], `Missing DEMO_LOADERS[${example.id}]`).toBe('function')
      expect(typeof DEMO_RAW_SOURCES[example.id], `Missing DEMO_RAW_SOURCES[${example.id}]`).toBe('function')

      const scenePath = resolve(process.cwd(), `app/components/demos/scenes/${example.id}.ts`)
      expect(existsSync(scenePath), `Missing scene file: ${scenePath}`).toBe(true)
    }
  })

  it('has no duplicate example IDs', () => {
    const ids = EXAMPLES.map(e => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
