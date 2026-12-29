import * as THREE from 'three'
import { Block, InlineBlock, Text } from 'three-vr-ui'
import type { DemoViewportContext } from '../types'

export async function setup(ctx: DemoViewportContext) {
  const { scene, camera, uiContext, assetUrl } = ctx

  await uiContext.fonts.loadFont({
    name: 'Roboto',
    jsonUrl: assetUrl('/assets/fonts/Roboto-msdf.json'),
    textureUrl: assetUrl('/assets/fonts/Roboto-msdf.png'),
  })

  camera.position.set(0, 0, 1.8)

  const panel = new Block({
    context: uiContext,
    width: 1.48,
    height: 0.86,
    padding: [0.08, 0.1],
    gap: 0.05,
    contentDirection: 'column',
    justifyContent: 'center',
    alignItems: 'start',
    borderRadius: 0.06,
    borderWidth: 0.005,
    borderColor: new THREE.Color(0x6366f1),
    borderOpacity: 0.45,
    backgroundColor: new THREE.Color(0x0f172a),
    backgroundOpacity: 0.95,
    fontFamily: 'Roboto',
    fontTexture: 'Roboto',
    textAlign: 'left',
  })

  const title = new Text({
    context: uiContext,
    content: 'MSDF Typography & InlineBlock',
    fontSize: 0.072,
    letterSpacing: 0.003,
    fontColor: new THREE.Color(0xf8fafc),
  })

  // Inline flow container mixing Text and InlineBlock badges
  const inlineParagraph = new Block({
    context: uiContext,
    width: 1.28,
    height: 0.36,
    padding: [0.04, 0.05],
    borderRadius: 0.04,
    backgroundColor: new THREE.Color(0x1e293b),
    backgroundOpacity: 0.75,
    textAlign: 'left',
  })

  const statusDot = new InlineBlock({
    context: uiContext,
    width: 0.05,
    height: 0.05,
    borderRadius: 0.025,
    margin: [0, 0.02, 0, 0.02],
    verticalAlign: 'middle',
    backgroundColor: new THREE.Color(0x10b981),
  })

  const accentPill = new InlineBlock({
    context: uiContext,
    width: 0.12,
    height: 0.05,
    borderRadius: 0.02,
    margin: [0, 0.02, 0, 0.02],
    verticalAlign: 'middle',
    backgroundGradient: {
      colors: [new THREE.Color(0x0ea5e9), new THREE.Color(0x6366f1)],
      angle: 90,
    },
  })

  inlineParagraph.add(
    new Text({
      context: uiContext,
      content: 'Live status ',
      fontSize: 0.048,
      fontColor: new THREE.Color(0xe2e8f0),
    }),
    statusDot,
    new Text({
      context: uiContext,
      content: ' Online. InlineBlock flows naturally alongside MSDF glyphs ',
      fontSize: 0.048,
      fontColor: new THREE.Color(0xcbd5e1),
    }),
    accentPill,
    new Text({
      context: uiContext,
      content: ' with crisp kerning at any camera distance.',
      fontSize: 0.048,
      fontColor: new THREE.Color(0xcbd5e1),
    }),
  )

  const footer = new Text({
    context: uiContext,
    content: 'RGSS supersampling · Zero text/background z-fighting',
    fontSize: 0.038,
    fontColor: new THREE.Color(0x38bdf8),
  })

  panel.add(title, inlineParagraph, footer)
  scene.add(panel)
}
