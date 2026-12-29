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

  camera.position.set(0, 0, 1.65)

  const card = new Block({
    context: uiContext,
    width: 1.25,
    height: 0.62,
    padding: [0.07, 0.1],
    gap: 0.04,
    contentDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 0.06,
    borderWidth: 0.005,
    borderColor: new THREE.Color(0x38bdf8),
    borderOpacity: 0.55,
    backgroundGradient: {
      colors: [new THREE.Color(0x0f172a), new THREE.Color(0x1e3a5f)],
      angle: 135,
    },
    fontFamily: 'Roboto',
    fontTexture: 'Roboto',
  })

  card.add(
    new Text({
      context: uiContext,
      content: 'Hello three-vr-ui',
      fontSize: 0.09,
      fontColor: new THREE.Color(0xf8fafc),
    }),
    new Text({
      context: uiContext,
      content: 'Pure ESM · TypeScript · Zero runtime dependencies',
      fontSize: 0.042,
      fontColor: new THREE.Color(0x7dd3fc),
    }),
  )

  scene.add(card)

  onFrame((_dt, elapsed) => {
    card.rotation.y = Math.sin(elapsed * 0.7) * 0.08
  })
}
