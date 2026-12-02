import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash, webcrypto } from 'node:crypto'
import { createRequire } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { constants, createContext, runInContext } from 'node:vm'
import { findModules, MISSING_HINT } from '../../tools/bundle/node-modules.mjs'

const modules = findModules(['jsdom'])
assert.ok(modules, `jsdom was not found; ${MISSING_HINT}`)
const { JSDOM } = createRequire(path.join(modules, 'package.json'))('jsdom')
const root = new URL('../../', import.meta.url)
const wasm = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0)
const hash = createHash('sha256').update(wasm).digest('hex')
const bootstrap = execFileSync('python3', ['-B', '-c', `
from backend.player.frame import engine_bootstrap
print(engine_bootstrap(${JSON.stringify(hash)}, 'engine/src/web-annotations'))
`], { cwd: root, encoding: 'utf8' }).trim().slice('<script>'.length, -'</script>'.length)

test('the deferred factory is wrapped once before the next deferred script', async t => {
  const { window } = new JSDOM()
  t.after(() => window.close())
  const { document, HTMLScriptElement, CustomEvent } = window
  const runtimeEvents = []
  const runtimeRequests = []
  window.addEventListener('hermretro-player-runtime', event => { runtimeEvents.push(event) })
  const context = createContext({
    document, HTMLScriptElement, CustomEvent, queueMicrotask, crypto: webcrypto,
    fetch: async url => {
      runtimeRequests.push(url)
      return new Response(wasm)
    },
    dispatchEvent: window.dispatchEvent.bind(window)
  })
  const evaluate = source => runInContext(source, context, {
    filename: fileURLToPath(new URL('player-bootstrap.js', root)),
    importModuleDynamically: constants.USE_MAIN_CONTEXT_DEFAULT_LOADER
  })
  const scriptLoaded = () => {
    const script = document.createElement('script')
    document.body.append(script)
    script.dispatchEvent(new window.Event('load'))
  }

  evaluate(bootstrap)
  scriptLoaded() // An unrelated deferred script may run first.
  assert.deepEqual(runtimeRequests, [])

  evaluate('var Binjgb = async options => ({ options })')
  scriptLoaded()
  const loaded = evaluate(`
    const modulePromise = Binjgb({ fromVendor: true });
    class Emulator {}
    const emulator = {};
    class Audio { static ctx = {}; }
    modulePromise;
  `)
  scriptLoaded()

  const module = await loaded
  assert.equal(module.codexRuntimeSha256, hash)
  assert.equal(module.options.fromVendor, true)
  assert.deepEqual([...module.options.wasmBinary], [...wasm])
  assert.deepEqual(runtimeRequests, [`./codex-annotations/binjgb-${hash}.wasm`])
  assert.deepEqual(runtimeEvents.map(event => event.type), ['hermretro-player-runtime'])
  assert.equal(runtimeEvents[0].detail.currentPlayer(), evaluate('emulator'))
})
