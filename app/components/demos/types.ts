import type * as THREE from 'three'
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { UIContext } from 'three-vr-ui'
import type { Ref } from 'vue'

export type DemoCategory =
  | 'layout'
  | 'grid'
  | 'typography'
  | 'interactivity'
  | 'keyboard'
  | 'styling'

export interface ExampleMeta {
  id: string
  category: DemoCategory
  tags: DemoCategory[]
  featured?: boolean
  defaultHeight?: number
}

export interface DemoViewportContext {
  container: HTMLElement
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  controls: OrbitControls
  uiContext: UIContext
  assetUrl: (path: string) => string
  isDark: Ref<boolean>
  onFrame: (callback: (deltaSeconds: number, elapsedSeconds: number) => void) => void
}

export interface DemoModule {
  setup: (ctx: DemoViewportContext) => Promise<(() => void) | void>
}
