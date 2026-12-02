import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash, webcrypto } from 'node:crypto'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { constants, createContext, runInContext } from 'node:vm'

const root = new URL('../../', import.meta.url)
const wasm = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0)
const hash = createHash('sha256').update(wasm).digest('hex')
const bootstrap = execFileSync('python3', ['-B', '-c', `
from backend.player.frame import engine_bootstrap
print(engine_bootstrap(${JSON.stringify(hash)}, 'engine/src/web-annotations'))
`], { cwd: root, encoding: 'utf8' }).trim().slice('<script>'.length, -'</script>'.length)

test('the deferred factory is wrapped once before the next deferred script', async () => {
  class HTMLScriptElement {}
  const document = new EventTarget()
  const runtimeEvents = []
  const runtimeRequests = []
  const context = createContext({
    document, HTMLScriptElement, CustomEvent, queueMicrotask, crypto: webcrypto,
    fetch: async url => {
      runtimeRequests.push(url)
      return new Response(wasm)
    },
    dispatchEvent: event => { runtimeEvents.push(event) }
  })
  const evaluate = source => runInContext(source, context, {
    filename: fileURLToPath(new URL('player-bootstrap.js', root)),
    importModuleDynamically: constants.USE_MAIN_CONTEXT_DEFAULT_LOADER
  })
  const scriptLoaded = () => document.dispatchEvent(Object.defineProperty(new Event('load'), 'target', {
    value: new HTMLScriptElement()
  }))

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
