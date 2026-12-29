import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { createUIContext } from 'three-vr-ui'
import type { Ref } from 'vue'
import type { DemoModule, DemoViewportContext } from '~/components/demos/types'

export interface UseThreeViewportOptions {
  containerRef: Ref<HTMLElement | null>
  isDark: Ref<boolean>
  loadScene: () => Promise<DemoModule>
  assetUrl: (path: string) => string
  immediate?: boolean
}

const DARK_BG = 0x0b0f19
const LIGHT_BG = 0xeef2f6

export function useThreeViewport(options: UseThreeViewportOptions) {
  const isLoading = ref(true)
  const errorMessage = ref<string | null>(null)
  const initialCameraPos = new THREE.Vector3(0, 0, 2.2)
  const initialTarget = new THREE.Vector3(0, 0, 0)

  let renderer: THREE.WebGLRenderer | null = null
  let scene: THREE.Scene | null = null
  let camera: THREE.PerspectiveCamera | null = null
  let controls: OrbitControls | null = null
  let uiContext: ReturnType<typeof createUIContext> | null = null
  let sceneCleanup: (() => void) | void
  let resizeObserver: ResizeObserver | null = null
  let intersectionObserver: IntersectionObserver | null = null
  let rafId: number | null = null
  let isVisible = false
  let initialized = false
  let disposed = false

  const frameCallbacks: Array<(delta: number, elapsed: number) => void> = []

  function applyBackdrop(dark: boolean) {
    if (scene) {
      scene.background = new THREE.Color(dark ? DARK_BG : LIGHT_BG)
    }
  }

  function resetCamera() {
    if (!camera || !controls) return
    camera.position.copy(initialCameraPos)
    controls.target.copy(initialTarget)
    controls.update()
  }

  function startLoop() {
    if (rafId !== null || disposed || !renderer || !scene || !camera) return
    const clock = new THREE.Clock()

    const tick = () => {
      if (disposed || !isVisible) {
        rafId = null
        return
      }
      rafId = requestAnimationFrame(tick)
      const delta = Math.min(clock.getDelta(), 0.1)
      const elapsed = clock.elapsedTime

      for (const cb of frameCallbacks) {
        cb(delta, elapsed)
      }
      controls?.update()
      uiContext?.update(delta)
      renderer?.render(scene!, camera!)
    }

    rafId = requestAnimationFrame(tick)
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
  }

  async function initViewport() {
    if (initialized || disposed) return
    const container = options.containerRef.value
    if (!container) return
    initialized = true
    isLoading.value = true
    errorMessage.value = null

    try {
      const width = Math.max(container.clientWidth, 300)
      const height = Math.max(container.clientHeight, 260)

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(width, height)
      renderer.outputColorSpace = THREE.SRGBColorSpace
      container.innerHTML = ''
      container.appendChild(renderer.domElement)

      scene = new THREE.Scene()
      applyBackdrop(options.isDark.value)

      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
      camera.position.set(0, 0, 2.2)

      controls = new OrbitControls(camera, renderer.domElement)
      controls.enableDamping = true
      controls.dampingFactor = 0.08
      controls.minDistance = 0.8
      controls.maxDistance = 6
      controls.enablePan = false

      // Subtle ambient + directional lighting for any 3D accents
      scene.add(new THREE.AmbientLight(0xffffff, 0.9))
      const dirLight = new THREE.DirectionalLight(0x38bdf8, 0.6)
      dirLight.position.set(2, 3, 4)
      scene.add(dirLight)

      uiContext = createUIContext()

      const ctx: DemoViewportContext = {
        container,
        scene,
        camera,
        renderer,
        controls,
        uiContext,
        assetUrl: options.assetUrl,
        isDark: options.isDark,
        onFrame: (cb) => {
          frameCallbacks.push(cb)
        },
      }

      const mod = await options.loadScene()
      if (disposed) return

      sceneCleanup = await mod.setup(ctx)
      if (disposed) {
        if (typeof sceneCleanup === 'function') sceneCleanup()
        return
      }

      initialCameraPos.copy(camera.position)
      initialTarget.copy(controls.target)

      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = Math.max(Math.floor(entry.contentRect.width), 1)
          const h = Math.max(Math.floor(entry.contentRect.height), 1)
          if (camera && renderer) {
            camera.aspect = w / h
            camera.updateProjectionMatrix()
            renderer.setSize(w, h)
          }
        }
      })
      resizeObserver.observe(container)

      isLoading.value = false
      if (isVisible) {
        startLoop()
      }
    }
    catch (err) {
      isLoading.value = false
      errorMessage.value = err instanceof Error ? err.message : 'WebGL initialization failed'
    }
  }

  function dispose() {
    disposed = true
    stopLoop()
    resizeObserver?.disconnect()
    intersectionObserver?.disconnect()

    if (typeof sceneCleanup === 'function') {
      try {
        sceneCleanup()
      }
      catch {
        // Ignore scene cleanup errors on teardown
      }
    }

    controls?.dispose()

    if (scene) {
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh
          if (mesh.material) {
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
            for (const mat of mats) mat.dispose()
          }
        }
      })
    }

    uiContext?.fonts.dispose()
    renderer?.dispose()
    if (renderer?.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement)
    }

    renderer = null
    scene = null
    camera = null
    controls = null
    uiContext = null
  }

  watch(options.isDark, (dark) => {
    applyBackdrop(dark)
  })

  function attachToElement(el: HTMLElement) {
    if (initialized || disposed || intersectionObserver) return

    if (options.immediate) {
      isVisible = true
      void initViewport()
      return
    }

    intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        isVisible = entry.isIntersecting
        if (isVisible) {
          if (!initialized) {
            void initViewport()
          }
          else {
            startLoop()
          }
        }
        else {
          stopLoop()
        }
      },
      { rootMargin: '150px' },
    )
    intersectionObserver.observe(el)
  }

  onMounted(() => {
    watch(
      options.containerRef,
      (el) => {
        if (el) {
          attachToElement(el)
        }
      },
      { immediate: true, flush: 'post' },
    )
  })

  onBeforeUnmount(() => {
    dispose()
  })

  return {
    isLoading,
    errorMessage,
    resetCamera,
  }
}
