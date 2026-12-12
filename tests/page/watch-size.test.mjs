import assert from 'node:assert/strict'
import { registerAliases } from './aliases.mjs'
import test from 'node:test'

registerAliases()

const { watchSize } = await import('#shared/ui/watch-size.js')

test('watchSize() watches every target with one observer until stopped', t => {
  const watches = []

  t.after(() => delete globalThis.ResizeObserver)
  globalThis.ResizeObserver = class {
    constructor(callback) {
      watches.push({ callback, targets: [], stopped: false })
    }
    observe(target) {
      watches.at(-1).targets.push(target)
    }
    disconnect() {
      watches.at(-1).stopped = true
    }
  }

  const onResize = () => {}
  const stop = watchSize(onResize, 'panel', 'page')

  assert.equal(watches.length, 1)
  assert.equal(watches[0].callback, onResize)
  assert.deepEqual(watches[0].targets, ['panel', 'page'])
  stop()
  assert.equal(watches[0].stopped, true)
})

test('watchSize() does nothing where there is no ResizeObserver', () => {
  assert.equal(watchSize(() => {}, 'panel'), undefined)
})
