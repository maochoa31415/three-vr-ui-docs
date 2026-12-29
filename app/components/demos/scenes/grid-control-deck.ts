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

  camera.position.set(0, 0, 2.05)

  // 2D Grid container (new in v0.3.0)
  const deck = new Block({
    context: uiContext,
    display: 'grid',
    width: 1.62,
    height: 1.04,
    padding: 0.06,
    rowGap: 0.045,
    columnGap: 0.045,
    gridTemplateColumns: ['1fr', '1fr', '1fr'],
    gridTemplateRows: [0.18, '1fr', '1fr'],
    borderRadius: 0.07,
    borderWidth: 0.005,
    borderColor: new THREE.Color(0x38bdf8),
    borderOpacity: 0.4,
    backgroundColor: new THREE.Color(0x0b1120),
    backgroundOpacity: 0.95,
    fontFamily: 'Roboto',
    fontTexture: 'Roboto',
  })

  function makeTile(opts: {
    label: string
    value: string
    accent: number
    gridColumn?: { start?: number, span?: number }
    gridRow?: { start?: number, span?: number }
  }) {
    const tile = new Block({
      context: uiContext,
      padding: [0.04, 0.05],
      gap: 0.02,
      contentDirection: 'column',
      justifyContent: 'center',
      alignItems: 'start',
      borderRadius: 0.045,
      backgroundColor: new THREE.Color(0x162033),
      borderWidth: 0.004,
      borderColor: new THREE.Color(opts.accent),
      borderOpacity: 0.45,
      gridColumn: opts.gridColumn,
      gridRow: opts.gridRow,
    })

    tile.add(
      new Text({
        context: uiContext,
        content: opts.label,
        fontSize: 0.036,
        fontColor: new THREE.Color(0x94a3b8),
      }),
      new Text({
        context: uiContext,
        content: opts.value,
        fontSize: 0.064,
        fontColor: new THREE.Color(opts.accent),
      }),
    )
    return tile
  }

  // Full-width spanning header (3 columns)
  const banner = new Block({
    context: uiContext,
    padding: [0.03, 0.06],
    contentDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 0.045,
    gridColumn: { start: 1, span: 3 },
    backgroundGradient: {
      colors: [new THREE.Color(0x0284c7), new THREE.Color(0x4f46e5)],
      angle: 90,
    },
  })
  banner.add(
    new Text({
      context: uiContext,
      content: '2D GRID CONTROL DECK',
      fontSize: 0.05,
      fontColor: new THREE.Color(0xffffff),
    }),
    new Text({
      context: uiContext,
      content: 'display: "grid"',
      fontSize: 0.04,
      fontColor: new THREE.Color(0xe0f2fe),
    }),
  )

  const fpsTile = makeTile({ label: 'FRAME RATE', value: '120 FPS', accent: 0x38bdf8 })
  const gpuTile = makeTile({ label: 'DRAW CALLS', value: '14', accent: 0x34d399 })
  const tallTile = makeTile({
    label: 'XR TRACKING',
    value: '6DoF\nLOCKED',
    accent: 0xa78bfa,
    gridRow: { start: 2, span: 2 },
  })
  const wideTile = makeTile({
    label: 'GRID SPAN (2 COLUMNS)',
    value: 'gridColumn: { start: 1, span: 2 }',
    accent: 0xfbbf24,
    gridColumn: { start: 1, span: 2 },
  })

  deck.add(banner, fpsTile, gpuTile, tallTile, wideTile)
  scene.add(deck)
}
