import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const LOCALES = ['en', 'es', 'pt', 'zh-cn'] as const

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj)
    .flatMap(([key, value]) => {
      const nextKey = prefix ? `${prefix}.${key}` : key
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        return flattenKeys(value as Record<string, unknown>, nextKey)
      }
      return [nextKey]
    })
    .sort()
}

describe('i18n parity', () => {
  it('all 4 locale JSON files share identical key sets', () => {
    const baseDir = resolve(process.cwd(), 'i18n/locales')
    const baseKeys = flattenKeys(JSON.parse(readFileSync(resolve(baseDir, 'en.json'), 'utf8')))

    for (const locale of LOCALES.slice(1)) {
      const localeKeys = flattenKeys(JSON.parse(readFileSync(resolve(baseDir, `${locale}.json`), 'utf8')))
      expect(localeKeys, `Key mismatch in i18n/locales/${locale}.json`).toEqual(baseKeys)
    }
  })

  it('all 4 content locale folders share identical Markdown files when populated', () => {
    const contentRoot = resolve(process.cwd(), 'content')
    if (!existsSync(resolve(contentRoot, 'en'))) {
      return
    }
    const baseFiles = readdirSync(resolve(contentRoot, 'en')).filter(f => f.endsWith('.md')).sort()
    expect(baseFiles.length).toBeGreaterThan(0)

    for (const locale of LOCALES.slice(1)) {
      const localeDir = resolve(contentRoot, locale)
      expect(existsSync(localeDir), `Missing content/${locale} directory`).toBe(true)
      const localeFiles = readdirSync(localeDir).filter(f => f.endsWith('.md')).sort()
      expect(localeFiles, `Markdown file mismatch in content/${locale}`).toEqual(baseFiles)
    }
  })
})
