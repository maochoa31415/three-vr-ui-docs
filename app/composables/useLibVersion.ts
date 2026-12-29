export function useLibVersion() {
  const config = useRuntimeConfig()
  const raw = String(config.public.libVersion || '0.3.0')
  return {
    raw,
    tag: `v${raw}`,
  }
}
