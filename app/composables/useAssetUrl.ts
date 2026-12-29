export function resolveAssetUrl(baseURL: string, assetPath: string): string {
  const normalizedBase = baseURL.endsWith('/') ? baseURL : `${baseURL}/`
  const normalizedPath = assetPath.replace(/^\/+/, '')
  return `${normalizedBase}${normalizedPath}`
}

export function useAssetUrl() {
  const config = useRuntimeConfig()
  const baseURL = config.app.baseURL || '/'
  return (assetPath: string) => resolveAssetUrl(baseURL, assetPath)
}
