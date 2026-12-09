import assert from 'node:assert/strict'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { JSDOM } = await import('jsdom')
const dom = new JSDOM('<!doctype html><div id="root"></div>')

globalThis.window = dom.window
globalThis.document = dom.window.document
globalThis.IS_REACT_ACT_ENVIRONMENT = true

const { act } = await import('react')
const { createRoot } = await import('react-dom/client')
const { jsx } = await import('react/jsx-runtime')
const { StepRow } = await import('#pages/build/transcript/step-row.js')

const step = (fields = {}) => {
  const tool = { drawn: 0, id: 'step-1', name: 'hermretro_build', ...fields }

  Object.defineProperty(tool, 'state', {
    get: () => {
      tool.drawn += 1

      return 'done'
    }
  })

  return tool
}

const row = async props => {
  const node = document.createElement('div')
  const root = createRoot(node)
  const draw = next => act(async () => root.render(jsx(StepRow, { assets: [], named: true, onOpenAsset: null, ...props, ...next })))

  document.body.append(node)
  await draw()

  return { draw, node }
}

const drawnBy = async (tool, draw) => {
  const before = tool.drawn

  await draw()

  return tool.drawn > before
}

test('a step that has not changed is not drawn again as the clock moves', async () => {
  const tool = step()
  const { draw } = await row({ freshFrom: 1_000, tool })

  assert.equal(await drawnBy(tool, () => draw({ assets: [], freshFrom: 2_000 })), false)
})

test('a step that changed is drawn again', async () => {
  const tool = step()
  const { draw, node } = await row({ freshFrom: 1_000, tool })

  await draw({ tool: step({ duration: 12 }) })
  assert.match(node.querySelector('.cs-b-dur').textContent, /12/)
})

test('a step with pictures is drawn each time, while they are new and after', async () => {
  const tool = step()
  const picture = { at: 5_000, path: 'assets/hero.png', version: 'step-1' }
  const { draw } = await row({ freshFrom: 1_000, tool })

  assert.equal(await drawnBy(tool, () => draw({ assets: [picture], freshFrom: 2_000 })), true)
  assert.equal(await drawnBy(tool, () => draw({ assets: [picture], freshFrom: 3_000 })), true)
  assert.equal(await drawnBy(tool, () => draw({ assets: [picture], freshFrom: 30_000 })), true)
  assert.equal(await drawnBy(tool, () => draw({ assets: [picture], freshFrom: 31_000 })), true)
  assert.equal(await drawnBy(tool, () => draw({ assets: [], freshFrom: 32_000 })), true)
  assert.equal(await drawnBy(tool, () => draw({ assets: [], freshFrom: 33_000 })), false)
})
