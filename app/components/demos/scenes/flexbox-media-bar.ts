import * as THREE from 'three'
import { Block, Text } from 'three-vr-ui'
import type { DemoViewportContext } from '../types'

export async function setup(ctx: DemoViewportContext) {
  const { scene, camera, uiContext, assetUrl } = ctx

  await uiContext.fonts.loadFont({
    name: 'Roboto',
    jsonUrl: assetUrl('/assets/fonts/Roboto-msdf.json'),
    textureUrl: assetUrl('/assets/fonts/Roboto-msdf.png'),
  })

  camera.position.set(0, 0, 1.9)

  // Horizontal Flexbox bar with gap and flexGrow track
  const bar = new Block({
    context: uiContext,
    width: 1.56,
    height: 0.42,
    padding: [0.05, 0.07],
    gap: 0.05,
    contentDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 0.08,
    borderWidth: 0.005,
    borderColor: new THREE.Color(0x38bdf8),
    borderOpacity: 0.4,
    backgroundGradient: {
      colors: [new THREE.Color(0x111827), new THREE.Color(0x1e293b)],
      angle: 90,
    },
    fontFamily: 'Roboto',
    fontTexture: 'Roboto',
  })

  // Album artwork chip (fixed square)
  const art = new Block({
    context: uiContext,
    width: 0.28,
    height: 0.28,
    borderRadius: 0.05,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundGradient: {
      colors: [new THREE.Color(0x0284c7), new THREE.Color(0x6366f1)],
      angle: 135,
    },
  })
  art.add(new Text({
    context: uiContext,
    content: 'XR',
    fontSize: 0.09,
    fontColor: new THREE.Color(0xffffff),
  }))

  // Flexible middle track info (flexGrow: 1)
  const trackCol = new Block({
    context: uiContext,
    width: 0.5,
    height: 0.28,
    flexGrow: 1,
    gap: 0.025,
    contentDirection: 'column',
    justifyContent: 'center',
    alignItems: 'start',
    backgroundOpacity: 0,
  })
  trackCol.add(
    new Text({
      context: uiContext,
      content: 'Orbital Horizon (Spatial Mix)',
      fontSize: 0.055,
      fontColor: new THREE.Color(0xf8fafc),
    }),
    new Text({
      context: uiContext,
      content: '3D Flexbox · flexGrow: 1 · gap: 0.05',
      fontSize: 0.036,
      fontColor: new THREE.Color(0x94a3b8),
    }),
  )

  // Right transport controls
  const controls = new Block({
    context: uiContext,
    width: 0.44,
    height: 0.24,
    gap: 0.03,
    contentDirection: 'row',
    justifyContent: 'end',
    alignItems: 'center',
    backgroundOpacity: 0,
  })

  for (const [label, highlight] of [['|<', false], ['PLAY', true], ['>|', false]] as const) {
    const btn = new Block({
      context: uiContext,
      width: highlight ? 0.18 : 0.1,
      height: 0.13,
      borderRadius: 0.04,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: new THREE.Color(highlight ? 0x0ea5e9 : 0x334155),
    })
    btn.add(new Text({
      context: uiContext,
      content: label,
      fontSize: 0.04,
      fontColor: new THREE.Color(0xffffff),
    }))
    controls.add(btn)
  }

  bar.add(art, trackCol, controls)
  scene.add(bar)
}
