import * as THREE from 'three'
import { Block, InteractionManager, Text } from 'three-vr-ui'
import { Keyboard } from 'three-vr-ui/keyboard'
import type { DemoViewportContext } from '../types'

export async function setup(ctx: DemoViewportContext) {
  const { scene, camera, renderer, uiContext, assetUrl, onFrame } = ctx

  await uiContext.fonts.loadFont({
    name: 'Roboto',
    jsonUrl: assetUrl('/assets/fonts/Roboto-msdf.json'),
    textureUrl: assetUrl('/assets/fonts/Roboto-msdf.png'),
  })

  camera.position.set(0, 0.08, 2.05)

  const group = new THREE.Group()
  scene.add(group)

  // Output / search field above the keyboard
  const searchBar = new Block({
    context: uiContext,
    width: 1.48,
    height: 0.22,
    padding: [0.04, 0.07],
    borderRadius: 0.05,
    borderWidth: 0.005,
    borderColor: new THREE.Color(0x38bdf8),
    backgroundColor: new THREE.Color(0x0f172a),
    backgroundOpacity: 0.95,
    justifyContent: 'center',
    alignItems: 'start',
    fontFamily: 'Roboto',
    fontTexture: 'Roboto',
  })
  searchBar.position.set(0, 0.36, 0)

  let typed = 'three-vr-ui'
  const inputText = new Text({
    context: uiContext,
    content: `> ${typed}_`,
    fontSize: 0.058,
    fontColor: new THREE.Color(0xf8fafc),
  })
  searchBar.add(inputText)
  group.add(searchBar)

  // Modular virtual keyboard from three-vr-ui/keyboard
  const keyboard = new Keyboard({
    context: uiContext,
    language: 'eng',
    fontFamily: 'Roboto',
    fontTexture: 'Roboto',
    backgroundColor: new THREE.Color(0x0f172a),
    backgroundOpacity: 0.92,
    borderRadius: 0.04,
    backspaceTexture: assetUrl('/assets/icons/backspace.png'),
    shiftTexture: assetUrl('/assets/icons/shift.png'),
    enterTexture: assetUrl('/assets/icons/enter.png'),
  })
  keyboard.position.set(0, -0.14, 0.06)
  keyboard.rotation.x = -0.22
  group.add(keyboard)

  const interaction = new InteractionManager({
    camera,
    domElement: renderer.domElement,
  })

  for (const key of keyboard.keys) {
    key.setupState({
      state: 'idle',
      attributes: {
        backgroundColor: new THREE.Color(0x1e293b),
        backgroundOpacity: 0.9,
      },
    })
    key.setupState({
      state: 'hovered',
      attributes: {
        backgroundColor: new THREE.Color(0x0284c7),
        backgroundOpacity: 1,
      },
    })
    key.setupState({
      state: 'selected',
      attributes: {
        backgroundColor: new THREE.Color(0x38bdf8),
        backgroundOpacity: 1,
      },
    })

    interaction.add(key, {
      onHover: () => key.setState('hovered'),
      onLeave: () => key.setState('idle'),
      onSelectStart: () => {
        key.setState('selected')
        const cmd = key.info.command
        if (cmd === 'backspace') {
          typed = typed.slice(0, -1)
        }
        else if (cmd === 'enter') {
          typed = ''
        }
        else if (cmd === 'shift') {
          keyboard.toggleCase()
        }
        else if (cmd === 'switch') {
          keyboard.setNextPanel()
        }
        else if (cmd === 'space') {
          typed += ' '
        }
        else if (key.info.input) {
          typed += key.info.input
        }
        inputText.set({ content: `> ${typed}_` })
      },
      onSelectEnd: () => key.setState('hovered'),
    })
  }

  onFrame(() => {
    interaction.update()
  })

  return () => {
    interaction.dispose()
  }
}
