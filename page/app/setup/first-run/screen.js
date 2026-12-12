import { jsx, jsxs, useState } from '#sdk'
import { Background } from '#app/background.js'
import { formatBytes } from '#app/format.js'
import cartridge from '#shared/art/setup-cartridge.png'
import wordmark from '#shared/art/setup-wordmark.png'
import { LegacyGateway } from './legacy-gateway.js'
import { repairable } from './route.js'
import { ImagePicker } from './image.js'
import { ProviderPicker } from './providers.js'
import { Working } from '#shared/ui/working.js'
import { FIRST_RUN_CSS } from './first-run.css.js'

const steps = [
  ['Studio profile', 'Create the hermretro profile in Hermes with its game-making skills. New Game opens after setup.'],
  ['Game tools', 'GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for playtesting.'],
  ['Model providers', 'Choose connections from your other Hermes profiles, or skip this step.'],
  ['Image generation', 'Choose an image provider for painted art, or skip this step.']
]
const component = { cli: 'GB Studio', gbdk: 'GBDK', uv: 'uv', emulator: 'Python and the emulator' }
const message = {
  profile: 'Preparing the studio profile…', checking: 'Checking HermRetro…', connect: 'Connecting to the studio…',
  offline: 'Reconnect to Hermes to continue.', conflict: 'A different profile already uses the name hermretro.',
  repair_profile: 'The HermRetro studio profile needs repair.'
}

function Welcome({ manifest, begin, busy }) {
  return jsxs('div', { className: 'cs-fr-intro', children: [
    ...steps.map(([title, detail]) => jsxs('section', { children: [jsx('h2', { children: title }), jsx('p', { children: detail })] }, title)),
    jsxs('div', { className: 'cs-fr-spec', children: [
      manifest && jsx('span', { children: `${formatBytes(manifest.bytes, { approx: true })} download · ${formatBytes(manifest.disk_bytes, { approx: true })} on disk` }),
      jsx('button', { className: 'cs-fr-primary', disabled: busy, onClick: begin, children: 'Setup HermRetro' })
    ] })
  ] })
}

export function FirstRunScreen({ flow, ctx }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const act = async fn => {
    if (busy) return
    setBusy(true)
    setError('')
    try { await fn(); flow.reload() } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  const { state, data, progress } = flow
  const percent = Number.isFinite(progress?.fraction) ? Math.round(progress.fraction * 100) : null
  const installing = state === 'installing'
  const arrival = state === 'arrival'
  if (state === 'checking') {
    return jsxs('main', { className: 'cs-fr', 'data-scene': state, children: [
      jsx('style', { children: FIRST_RUN_CSS }),
      jsx(Working, { quiet: true, children: message.checking })
    ] })
  }
  return jsxs('main', { className: 'cs-fr', 'data-scene': state,
    style: installing && percent !== null ? { '--cs-fr-veil': String(1 - .28 * Math.min(100, Math.max(0, percent)) / 100) } : undefined, children: [
    jsx('style', { children: FIRST_RUN_CSS }),
    jsx(Background, { id: 'platformer' }),
    arrival ? jsx('h1', { className: 'cs-fr-ready', 'data-at-flat': 'arrival', children: 'HermRetro is ready' }) : jsxs('div', {
      className: 'cs-fr-manual', children: [
        jsxs('h1', { className: 'cs-fr-title', children: ['Setup ', jsx('span', { role: 'img', 'aria-label': 'HermRetro', style: { maskImage: `url("${wordmark}")` } })] }),
        jsxs('div', { className: 'cs-fr-columns', children: [
          jsx('img', { src: cartridge, alt: '', className: 'cs-fr-cart' }),
          state === 'welcome' ? jsx(Welcome, { manifest: data.manifest, busy, begin: () => act(() => flow.request('begin')) }) :
          state === 'legacy' ? jsx(LegacyGateway, { binding: flow.binding, reload: flow.reload }) :
          installing && data.provider_decision === 'pending' ? jsx(ProviderPicker, { ctx, request: flow.request, read: flow.read, restartNeeded: flow.restartNeeded, onDone: flow.reload }, data.session) :
          installing && data.image_decision === 'pending' ? jsx(ImagePicker, { request: flow.request, read: flow.read, onDone: flow.reload }, data.session) :
          jsxs('section', { className: 'cs-fr-state', children: [
            jsx('h2', { role: 'status', children: message[state] ?? (installing ? 'Game tools' : 'Setup unavailable') }),
            (state === 'error' || error) && jsx('p', { role: 'alert', children: error || flow.error }),
            installing && !flow.retry && jsx('p', { children: progress?.state === 'done' ? 'Verifying your studio…' : 'Preparing your game tools…' }),
            repairable(data) && jsx('button', { disabled: busy, onClick: () => act(() => flow.request('repair_profile', {}, 240_000)), children: 'Repair studio profile' }),
            state === 'conflict' && data.adoptable && jsx('button', { disabled: busy, onClick: () => act(flow.adopt), children: 'Use this profile' }),
            ['error', 'offline', 'conflict'].includes(state) && jsx('button', { onClick: flow.reload, children: 'Check again' })
          ] })
        ] }),
        error && state !== 'error' && jsx('p', { role: 'alert', children: error }),
        installing && jsxs('footer', { className: 'cs-fr-progress', children: [
          jsxs('div', { children: [
            jsx('span', { role: 'status', children: flow.retry ? progress.error || 'Installation paused' : progress.current ? `Installing ${component[progress.current] ?? progress.current}` : progress.state === 'done' ? 'Game tools installed' : 'Installing game tools' }),
            jsx('b', { children: percent === null ? '' : `${percent}%` }),
            jsx('progress', { max: 100, value: percent ?? undefined, 'aria-label': 'Game tools installed' })
          ] }),
          flow.retry ? jsx('button', { disabled: busy, onClick: () => act(() => flow.request('retry_install')), children: 'Resume install' }) :
          progress.state === 'running' && progress.run_id === data.operation && jsx('button', { disabled: busy || !!progress.cancel_requested_at, onClick: () => act(flow.cancel), children: 'Pause' })
        ] })
      ] })
  ] })
}
