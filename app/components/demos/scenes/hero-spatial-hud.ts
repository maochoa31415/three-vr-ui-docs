import * as THREE from 'three'
import { Block, Easings, InteractionManager, Text } from 'three-vr-ui'
import libPkg from 'three-vr-ui/package.json'
import type { DemoViewportContext } from '../types'

interface TabSpec {
  id: string
  label: string
  headline: string
  metric: string
  caption: string
  accent: number
}

const TABS: TabSpec[] = [
  {
    id: 'layout',
    label: 'Layout',
    headline: 'Flexbox + 2D Grid Engine',
    metric: 'O(N) 2-Pass',
    caption: 'Zero-allocation layout with fr/minmax tracks, spans, and intrinsic sizing.',
    accent: 0x0ea5e9,
  },
  {
    id: 'xr',
    label: 'WebXR',
    headline: '90 / 120 FPS Ready',
    metric: '0 GC / frame',
    caption: 'Coplanar polygonOffset depth layering eliminates text z-fighting.',
    accent: 0x6366f1,
  },
  {
    id: 'input',
    label: 'Input',
    headline: 'States & Transitions',
    metric: 'Desktop + XR',
    caption: 'Unified pointer, touch, and XR ray interaction with smooth Easings.',
    accent: 0x10b981,
  },
]

export async function setup(ctx: DemoViewportContext) {
  const { scene, camera, renderer, uiContext, assetUrl, onFrame } = ctx

  await uiContext.fonts.loadFont({
    name: 'Roboto',
    jsonUrl: assetUrl('/assets/fonts/Roboto-msdf.json'),
    textureUrl: assetUrl('/assets/fonts/Roboto-msdf.png'),
  })

  camera.position.set(0, 0.05, 1.95)

  const hud = new Block({
    context: uiContext,
    width: 1.55,
    height: 0.96,
    padding: 0.07,
    gap: 0.05,
    contentDirection: 'column',
    justifyContent: 'space-between',
    borderRadius: 0.07,
    borderWidth: 0.006,
    borderColor: new THREE.Color(0x38bdf8),
    borderOpacity: 0.45,
    backgroundGradient: {
      colors: [new THREE.Color(0x0f172a), new THREE.Color(0x1e293b)],
      angle: 140,
    },
    backgroundOpacity: 0.94,
    fontFamily: 'Roboto',
    fontTexture: 'Roboto',
  })

  // Header row with title + live badge
  const header = new Block({
    context: uiContext,
    width: 1.41,
    height: 0.14,
    contentDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundOpacity: 0,
  })

  const brand = new Text({
    context: uiContext,
    content: `three-vr-ui  v${libPkg.version}`,
    fontSize: 0.062,
    fontColor: new THREE.Color(0xf8fafc),
  })

  const badge = new Block({
    context: uiContext,
    width: 0.34,
    height: 0.1,
    borderRadius: 0.05,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: new THREE.Color(0x0284c7),
    backgroundOpacity: 0.9,
  })
  badge.add(new Text({
    context: uiContext,
    content: 'SPATIAL HUD',
    fontSize: 0.036,
    fontColor: new THREE.Color(0xffffff),
  }))

  header.add(brand, badge)

  // Interactive tab bar
  const tabBar = new Block({
    context: uiContext,
    width: 1.41,
    height: 0.15,
    gap: 0.03,
    padding: 0.02,
    borderRadius: 0.04,
    contentDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: new THREE.Color(0x020617),
    backgroundOpacity: 0.65,
  })

  // Content display card
  const bodyCard = new Block({
    context: uiContext,
    width: 1.41,
    height: 0.48,
    padding: [0.05, 0.06],
    gap: 0.03,
    borderRadius: 0.05,
    contentDirection: 'column',
    justifyContent: 'center',
    backgroundColor: new THREE.Color(0x0f172a),
    backgroundOpacity: 0.8,
    borderWidth: 0.004,
    borderColor: new THREE.Color(0x38bdf8),
    borderOpacity: 0.35,
  })

  const metricText = new Text({
    context: uiContext,
    content: TABS[0]!.metric,
    fontSize: 0.042,
    fontColor: new THREE.Color(0x38bdf8),
  })
  const headlineText = new Text({
    context: uiContext,
    content: TABS[0]!.headline,
    fontSize: 0.072,
    fontColor: new THREE.Color(0xf8fafc),
  })
  const captionText = new Text({
    context: uiContext,
    content: TABS[0]!.caption,
    fontSize: 0.045,
    fontColor: new THREE.Color(0xcbd5e1),
  })

  bodyCard.add(metricText, headlineText, captionText)
  hud.add(header, tabBar, bodyCard)
  scene.add(hud)

  const interaction = new InteractionManager({
    camera,
    domElement: renderer.domElement,
  })

  let activeTabIndex = 0
  const tabButtons: Block[] = []

  function selectTab(index: number) {
    activeTabIndex = index
    const spec = TABS[index]!
    metricText.set({ content: spec.metric, fontColor: new THREE.Color(spec.accent) })
    headlineText.set({ content: spec.headline })
    captionText.set({ content: spec.caption })
    bodyCard.set({ borderColor: new THREE.Color(spec.accent) })
    badge.set({ backgroundColor: new THREE.Color(spec.accent) })

    tabButtons.forEach((btn, idx) => {
      btn.setState(idx === activeTabIndex ? 'active' : 'idle')
    })
  }

  TABS.forEach((tab, idx) => {
    const btn = new Block({
      context: uiContext,
      width: 0.43,
      height: 0.11,
      borderRadius: 0.03,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: new THREE.Color(0x1e293b),
      backgroundOpacity: 0.75,
    })

    btn.add(new Text({
      context: uiContext,
      content: tab.label,
      fontSize: 0.044,
      fontColor: new THREE.Color(0xe2e8f0),
    }))

    btn.setupState({
      state: 'idle',
      attributes: {
        backgroundColor: new THREE.Color(0x1e293b),
        backgroundOpacity: 0.7,
      },
      transition: { duration: 0.18, easing: Easings.easeOutCubic },
    })

    btn.setupState({
      state: 'hovered',
      attributes: {
        backgroundColor: new THREE.Color(0x334155),
        backgroundOpacity: 0.95,
      },
      transition: { duration: 0.14, easing: Easings.easeOutCubic },
    })

    btn.setupState({
      state: 'active',
      attributes: {
        backgroundColor: new THREE.Color(tab.accent),
        backgroundOpacity: 1,
      },
      transition: { duration: 0.22, easing: Easings.easeInOutQuad },
    })

    interaction.add(btn, {
      onHover: () => {
        if (idx !== activeTabIndex) btn.setState('hovered')
      },
      onLeave: () => {
        btn.setState(idx === activeTabIndex ? 'active' : 'idle')
      },
      onSelectStart: () => {
        selectTab(idx)
      },
    })

    tabButtons.push(btn)
    tabBar.add(btn)
  })

  selectTab(0)

  onFrame((_dt, elapsed) => {
    hud.position.y = Math.sin(elapsed * 1.4) * 0.02
    hud.rotation.y = Math.sin(elapsed * 0.6) * 0.06
    interaction.update()
  })

  return () => {
    interaction.dispose()
  }
}
