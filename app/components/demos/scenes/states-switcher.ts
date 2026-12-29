import * as THREE from 'three'
import { Block, Easings, InteractionManager, Text } from 'three-vr-ui'
import type { DemoViewportContext } from '../types'

interface ModeSpec {
  id: string
  label: string
  detail: string
  color: number
}

const MODES: ModeSpec[] = [
  { id: 'focus', label: 'Focus', detail: 'Ambient noise cancelled · Minimal spatial chrome', color: 0x0ea5e9 },
  { id: 'collab', label: 'Collab', detail: 'Shared 3D canvas active · Voice spatialization on', color: 0x8b5cf6 },
  { id: 'passthrough', label: 'Passthrough', detail: 'Mixed Reality camera blend enabled at 90 Hz', color: 0x10b981 },
]

export async function setup(ctx: DemoViewportContext) {
  const { scene, camera, renderer, uiContext, assetUrl, onFrame } = ctx

  await uiContext.fonts.loadFont({
    name: 'Roboto',
    jsonUrl: assetUrl('/assets/fonts/Roboto-msdf.json'),
    textureUrl: assetUrl('/assets/fonts/Roboto-msdf.png'),
  })

  camera.position.set(0, 0, 1.85)

  const root = new Block({
    context: uiContext,
    width: 1.5,
    height: 0.78,
    padding: 0.07,
    gap: 0.06,
    contentDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 0.065,
    borderWidth: 0.005,
    borderColor: new THREE.Color(0x38bdf8),
    borderOpacity: 0.4,
    backgroundColor: new THREE.Color(0x0f172a),
    backgroundOpacity: 0.94,
    fontFamily: 'Roboto',
    fontTexture: 'Roboto',
  })

  const heading = new Text({
    context: uiContext,
    content: 'Hover & Click Modes (Easings.easeOutCubic)',
    fontSize: 0.052,
    fontColor: new THREE.Color(0xe2e8f0),
  })

  const buttonRow = new Block({
    context: uiContext,
    width: 1.36,
    height: 0.24,
    gap: 0.05,
    contentDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundOpacity: 0,
  })

  const statusText = new Text({
    context: uiContext,
    content: MODES[0]!.detail,
    fontSize: 0.044,
    fontColor: new THREE.Color(0x94a3b8),
  })

  root.add(heading, buttonRow, statusText)
  scene.add(root)

  const interaction = new InteractionManager({
    camera,
    domElement: renderer.domElement,
  })

  let activeIndex = 0
  const buttons: Block[] = []

  function activate(index: number) {
    activeIndex = index
    const mode = MODES[index]!
    statusText.set({ content: mode.detail, fontColor: new THREE.Color(mode.color) })
    root.set({ borderColor: new THREE.Color(mode.color) })
    buttons.forEach((btn, idx) => {
      btn.setState(idx === activeIndex ? 'selected' : 'idle')
    })
  }

  MODES.forEach((mode, idx) => {
    const btn = new Block({
      context: uiContext,
      width: 0.41,
      height: 0.18,
      borderRadius: 0.045,
      borderWidth: 0.004,
      borderColor: new THREE.Color(mode.color),
      borderOpacity: 0.4,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: new THREE.Color(0x1e293b),
    })

    btn.add(new Text({
      context: uiContext,
      content: mode.label,
      fontSize: 0.052,
      fontColor: new THREE.Color(0xffffff),
    }))

    btn.setupState({
      state: 'idle',
      attributes: {
        backgroundColor: new THREE.Color(0x1e293b),
        backgroundOpacity: 0.8,
        borderOpacity: 0.35,
      },
      transition: { duration: 0.2, easing: Easings.easeOutCubic },
    })

    btn.setupState({
      state: 'hovered',
      attributes: {
        backgroundColor: new THREE.Color(0x334155),
        backgroundOpacity: 1,
        borderOpacity: 0.9,
      },
      transition: { duration: 0.15, easing: Easings.easeOutCubic },
    })

    btn.setupState({
      state: 'selected',
      attributes: {
        backgroundColor: new THREE.Color(mode.color),
        backgroundOpacity: 1,
        borderOpacity: 1,
      },
      transition: { duration: 0.28, easing: Easings.easeInOutQuad },
    })

    interaction.add(btn, {
      onHover: () => {
        if (idx !== activeIndex) btn.setState('hovered')
      },
      onLeave: () => {
        btn.setState(idx === activeIndex ? 'selected' : 'idle')
      },
      onSelectStart: () => {
        activate(idx)
      },
    })

    buttons.push(btn)
    buttonRow.add(btn)
  })

  activate(0)

  onFrame(() => {
    interaction.update()
  })

  return () => {
    interaction.dispose()
  }
}
