import * as THREE from 'three'
import { Block, Text } from 'three-vr-ui'
import type { DemoViewportContext } from '../types'

export async function setup(ctx: DemoViewportContext) {
  const { scene, camera, uiContext, assetUrl, onFrame } = ctx

  await uiContext.fonts.loadFont({
    name: 'Roboto',
    jsonUrl: assetUrl('/assets/fonts/Roboto-msdf.json'),
    textureUrl: assetUrl('/assets/fonts/Roboto-msdf.png'),
  })

  camera.position.set(0, 0, 1.85)

  const wrapper = new Block({
    context: uiContext,
    width: 1.5,
    height: 0.9,
    padding: 0.06,
    gap: 0.05,
    contentDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 0.07,
    backgroundColor: new THREE.Color(0x090d16),
    backgroundOpacity: 0.92,
    borderWidth: 0.005,
    borderColor: new THREE.Color(0x334155),
    fontFamily: 'Roboto',
    fontTexture: 'Roboto',
  })

  // Left card: multi-stop gradient + thick rounded border
  const gradientCard = new Block({
    context: uiContext,
    width: 0.66,
    height: 0.74,
    padding: 0.06,
    gap: 0.03,
    contentDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: [0.09, 0.03, 0.09, 0.03],
    borderWidth: 0.01,
    borderColor: new THREE.Color(0x38bdf8),
    backgroundGradient: {
      colors: [new THREE.Color(0x0369a1), new THREE.Color(0x4338ca)],
      angle: 135,
    },
  })

  gradientCard.add(
    new Text({
      context: uiContext,
      content: 'Gradients & Borders',
      fontSize: 0.058,
      fontColor: new THREE.Color(0xffffff),
    }),
    new Text({
      context: uiContext,
      content: 'Per-corner borderRadius\n+ sRGB gradient output',
      fontSize: 0.038,
      fontColor: new THREE.Color(0xe0f2fe),
    }),
  )

  // Right card: hiddenOverflow clipping with animated inner strip
  const clipViewport = new Block({
    context: uiContext,
    width: 0.66,
    height: 0.74,
    padding: 0.05,
    contentDirection: 'column',
    justifyContent: 'start',
    alignItems: 'center',
    borderRadius: 0.06,
    borderWidth: 0.006,
    borderColor: new THREE.Color(0x10b981),
    backgroundColor: new THREE.Color(0x0f172a),
    hiddenOverflow: true,
  })

  const clipTitle = new Text({
    context: uiContext,
    content: 'hiddenOverflow: true',
    fontSize: 0.048,
    fontColor: new THREE.Color(0x34d399),
  })

  const scrollingContent = new Block({
    context: uiContext,
    width: 0.54,
    height: 0.9,
    padding: 0.04,
    borderRadius: 0.04,
    backgroundColor: new THREE.Color(0x1e293b),
  })

  scrollingContent.add(
    new Text({
      context: uiContext,
      content:
        'Hardware clipping planes cleanly mask child meshes and MSDF glyphs outside the container bounds — ideal for scrollable VR logs, lists, and notifications.',
      fontSize: 0.04,
      fontColor: new THREE.Color(0xcbd5e1),
    }),
  )

  clipViewport.add(clipTitle, scrollingContent)
  wrapper.add(gradientCard, clipViewport)
  scene.add(wrapper)

  onFrame((_dt, elapsed) => {
    scrollingContent.position.y = Math.sin(elapsed * 1.1) * 0.12
  })
}
