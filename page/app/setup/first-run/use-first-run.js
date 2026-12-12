import { host, useCallback, useEffect, useRef, useState, useValue } from '#sdk'
import { reconcilePreference } from './provider-preference.js'
import { recordProviders } from '#app/models/selection.js'
import { busyChats } from '#app/update/flow.js'
import { activeVisit, routeRevisions } from '#app/routing.js'
import { RPC_FIRST_RUN, RPC_INSTALL } from '#app/rpc.js'
import { readFirstRun, requestAt, restartNeeded } from './route.js'

const terminal = new Set(['failed', 'cancelled', 'interrupted'])
const RESTART = 'Restart Hermes to finish.'
const stepPending = data => data.provider_decision === 'pending' || data.image_decision === 'pending'
const opening = { state: 'checking' }
let confirmed = null

export function useFirstRun(ctx) {
  const gateway = useValue(host.state.gateway)
  const revision = useValue(routeRevisions)
  const owner = useValue(activeVisit)
  const live = useRef(null)
  const [snapshot, setSnapshot] = useState(null)
  const [refresh, setRefresh] = useState(0)
  const reload = useCallback(() => setRefresh(n => n + 1), [])
  const request = useCallback(async (action, args = {}, timeout) => {
    const binding = live.current
    if (!binding || binding.owner !== owner) throw new Error('Reconnect to the current studio.')
    const { session, operation, snapshot: identity } = binding.data
    if (action === 'maintain') {
      if (!binding.data.studio_route || !binding.data.completed || (await busyChats(binding)).length) {
        throw Object.assign(new Error('The studio is in use.'), { code: 'STUDIO_BUSY' })
      }
    }
    return requestAt(binding, RPC_FIRST_RUN, { session, operation, snapshot: identity, ...args, action }, timeout)
  }, [owner])
  const stale = useCallback(async () => {
    if (live.current?.owner !== owner) throw new Error('Reconnect to the current studio.')
    return restartNeeded(live.current)
  }, [owner])
  const visited = useRef(null)
  const repaired = useRef(null)
  const handedOff = useRef(null)
  useEffect(() => {
    let mounted = true, timer, uncertainVerification
    const publish = state => { if (mounted) setSnapshot({ owner, revision, ...state }) }
    const later = delay => { if (mounted) timer = setTimeout(tick, delay) }
    async function tick() {
      let verifying = false
      try {
        // A probe may have committed before its reply was lost. Ask the same gateway what it saved.
        const binding = uncertainVerification
          ? { ...uncertainVerification, data: await requestAt(uncertainVerification, RPC_FIRST_RUN) }
          : await readFirstRun(owner)
        if (!mounted) return
        if (uncertainVerification) {
          const before = uncertainVerification.data
          if (binding.data.state === before.state && binding.data.snapshot === before.snapshot &&
              binding.data.session === before.session && binding.data.operation === before.operation) {
            publish({ state: 'error', data: binding.data, error: 'Studio verification could not be confirmed.' })
            later(4000)
            return
          }
          uncertainVerification = null
        }
        live.current = binding
        const data = binding.data
        reconcilePreference(ctx, data)
        const state = data.state
        if (state !== 'ready' || !data.studio_route) confirmed = null
        if (state === 'ready' && data.studio_route) {
          recordProviders(owner, data.provider_ids)
          if (visited.current === data.session && handedOff.current !== data.session) {
            publish({ data, state: 'arrival' })
            timer = setTimeout(() => { handedOff.current = data.session; later(0) }, 7500)
          } else {
            confirmed = { owner, revision, data }
            publish({ data, state, arrived: handedOff.current === data.session })
            later(30_000)
          }
          return
        }
        if (['welcome', 'conflict', 'legacy', 'repair_profile'].includes(state)) {
          publish({ data, state, shown: binding })
          // Observe consent or repair from another window without starting any work.
          later(4000)
          return
        }
        if (!data.completed && data.session && data.provider_decision !== 'legacy') visited.current = data.session
        if (state === 'recover' || (state === 'installing' && data.profile_state === 'missing')) {
          publish({ data, state: 'profile' })
          await request('profile')
          later(0)
          return
        }
        if (state === 'verify' || state === 'connect') {
          if (binding.stale) {
            publish({ data, state: 'error', error: RESTART })
            later(1800)
            return
          }
          publish({ data, state: 'connect' })
          if (data.studio_route) {
            verifying = true
            await request('verify')
          }
          later(data.studio_route ? 0 : 1800)
          return
        }
        if (!['installing', 'repair'].includes(state)) throw new Error('Reconnect to the updated HermRetro plugin.')
        let progress = (await requestAt(binding, RPC_INSTALL, { action: 'status' })).install
        if (!mounted) return
        if (!progress || typeof progress.state !== 'string') throw new Error('The installer could not be reached.')
        const applying = progress.state === 'running' || progress.elsewhere || progress.worker_left
        if (!applying && state === 'repair' && !data.repair_paused && repaired.current !== data.operation) {
          repaired.current = data.operation
          const result = await request('retry_install', { automatic: true })
          repaired.current = result.operation ?? data.operation
          later(0)
          return
        }
        if (!applying && state === 'installing' && (!data.admitted || progress.run_id !== data.operation)) {
          progress = (await request('install')).install
        }
        const retry = !applying && (terminal.has(progress.state) || state === 'repair')
        if (binding.stale && progress.state === 'done' && !applying && !retry && !stepPending(data)) {
          publish({ data, state: 'error', error: RESTART })
          later(1500)
          return
        }
        publish({ data, state: 'installing', progress, retry })
        if (retry) { later(4000); return }
        if (progress.state === 'done' && data.studio_route && !stepPending(data) && !applying) {
          verifying = true
          await request('verify')
          later(0)
        } else later(1500)
      } catch (error) {
        if (error.code === 'SETUP_CHANGED' || error.code === 'INSTALL_IN_PROGRESS') later(1500)
        else if (mounted) {
          confirmed = null
          const binding = live.current
          const data = binding?.owner === owner && binding.revision === revision ? binding.data : null
          setSnapshot(previous => previous?.owner === owner && previous.revision === revision &&
            !verifying && previous.state === 'installing' && previous.data.session === data?.session && previous.data.operation === data?.operation
            ? previous : { owner, revision, state: 'error', error: error.message, data })
          if (verifying && !error.answered) uncertainVerification = binding
          if (!verifying || uncertainVerification) later(4000)
        }
      }
    }
    if (gateway === 'open') void tick()
    return () => { mounted = false; clearTimeout(timer) }
  }, [gateway, owner, revision, refresh, request])

  const current = snapshot?.owner === owner && snapshot.revision === revision
  const reopened = !snapshot && confirmed?.owner === owner && confirmed.revision === revision
  const state = current ? snapshot : reopened ? { data: confirmed.data, state: 'ready' } : opening
  const reconciling = !current && snapshot?.state === 'ready'
  const binding = current ? live.current : null
  return { ...state, reconciling, state: gateway === 'open' || state.state === 'ready' ? state.state : 'offline', request, reload, restartNeeded: stale,
    binding,
    read: binding ? (method, params, timeout) => requestAt(binding, method, params, timeout) : null,
    adopt: () => requestAt(state.shown, RPC_FIRST_RUN, {
      action: 'adopt', session: state.data.session, snapshot: state.data.snapshot, adoptable: state.data.adoptable
    }),
    cancel: async () => {
      const binding = live.current
      if (!binding || state.progress?.run_id !== binding.data.operation) throw new Error('This install changed.')
      await requestAt(binding, RPC_INSTALL, { action: 'cancel', run_id: binding.data.operation })
      reload()
    }
  }
}
