import { describe, expect, it } from 'vitest'
import { resolveAssetUrl } from '../app/composables/useAssetUrl'

describe('resolveAssetUrl', () => {
  it('joins root baseURL with leading slash asset path', () => {
    expect(resolveAssetUrl('/', '/assets/fonts/Roboto-msdf.json')).toBe('/assets/fonts/Roboto-msdf.json')
  })

  it('joins root baseURL with relative asset path', () => {
    expect(resolveAssetUrl('/', 'assets/fonts/Roboto-msdf.json')).toBe('/assets/fonts/Roboto-msdf.json')
  })

  it('joins GitHub Pages subpath baseURL without double slashes', () => {
    expect(resolveAssetUrl('/three-vr-ui-docs/', '/assets/fonts/Roboto-msdf.png')).toBe(
      '/three-vr-ui-docs/assets/fonts/Roboto-msdf.png',
    )
  })

  it('handles subpath baseURL without trailing slash', () => {
    expect(resolveAssetUrl('/three-vr-ui-docs', 'assets/icons/enter.png')).toBe(
      '/three-vr-ui-docs/assets/icons/enter.png',
    )
  })
})
