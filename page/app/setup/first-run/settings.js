import { Button, host, jsx, jsxs, useCallback, useEffect, useRef, useState, useValue } from '#sdk'
import { routingVisit } from '#app/routing.js'
import { RPC_DOCTOR, RPC_FIRST_RUN, RPC_REMOVE_TOOLS, RPC_STATUS } from '#app/rpc.js'
import { FirmwareBody, DevModeBody, DeviceSoftwareBody, HardwareBody } from '#app/setup/hardware-steps.js'
import { RemoveTools } from '#app/setup/remove-tools.js'
import { computeSteps, useSetupMemory } from '#app/setup/steps.js'
import { ImagePicker } from './image.js'
import { ProviderPicker } from './providers.js'
import { bindingCurrent, readFirstRun, repairable, requestAt } from './route.js'
import { BASE_CSS } from '#shared/styles/base.css.js'
import { HARDWARE_STEPS_CSS } from '#app/setup/hardware-steps.css.js'
import { FIRST_RUN_CSS } from './style.js'

const hardware = { firmware: FirmwareBody, devmode: DevModeBody, devicecli: DeviceSoftwareBody, hardware: HardwareBody }
export function SetupSettings({ ctx }) {
  const [state, setState] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [managing, setManaging] = useState(false)
  const [imaging, setImaging] = useState(false)
  const [memory, update] = useSetupMemory(ctx)
  const connection = useValue(host.state.connectionId)
  const profile = useValue(host.state.profile)
  const binding = useRef(null)
  const cycle = useRef(0)
  const refresh = useCallback(async () => {
    const visit = ++cycle.current
    try {
      const next = await readFirstRun(routingVisit())
      let data, report
      if (next.data.completed && next.data.studio_route) {
        data = await requestAt(next, RPC_STATUS, { sync: false })
        report = await requestAt(next, RPC_DOCTOR)
      }
      if (visit === cycle.current) {
        binding.current = next
        setState({ first: next.data, data, report })
        setError('')
      }
    } catch (err) { if (visit === cycle.current) setError(err.message) }
  }, [])
  useEffect(() => {
    binding.current = null
    setState(null)
    setManaging(false)
    setImaging(false)
    void refresh()
    return () => { cycle.current++ }
  }, [refresh, connection, profile])
  const request = useCallback((action, extra = {}, timeout) => {
    const current = binding.current
    const { session, snapshot, operation } = current.data
    return requestAt(current, RPC_FIRST_RUN, { session, snapshot, operation, ...extra, action }, timeout)
  }, [])
  const act = async fn => {
    setBusy(true)
    try { await fn(); await refresh() } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  const studio = binding.current
  const chat = studio?.data.studio_route ? {
    target: { profile: studio.route ? 'hermretro' : null, chatRoute: studio.route },
    canUseBackend: () => binding.current === studio && bindingCurrent(studio)
  } : undefined
  const status = { data: state?.data, refetch: refresh }
  const doctor = { data: state?.report }
  const components = (state?.report?.components ?? []).filter(c => c.detected)
  const steps = computeSteps({ backend: state?.data ? 'ok' : 'checking', status, doctor, memory })
  return jsxs('section', { className: 'cs-maintenance', children: [
    // Settings is outside the studio page, so the classes its steps share come with it.
    jsx('style', { children: BASE_CSS + HARDWARE_STEPS_CSS + FIRST_RUN_CSS }),
    jsx('h3', { className: 'cs-rst-head', children: 'Studio maintenance' }),
    error && jsx('p', { role: 'alert', children: error }),
    state?.data && jsx('p', { children: [state.data.plugin?.version && `HermRetro ${state.data.plugin.version}`, ...components.map(c => `${c.label ?? c.id} ${c.detected}`)].filter(Boolean).join(' · ') }),
    jsx(Button, { disabled: busy, onClick: () => void act(async () => {
      if (state?.first.studio_route && state.first.completed) await request('verify')
    }), children: 'Check again' }),
    state?.first.state === 'repair' && jsx(Button, { disabled: busy, onClick: () => void act(() => request('retry_install')), children: 'Repair game tools' }),
    repairable(state?.first) && jsx(Button, { disabled: busy, onClick: () => void act(() => request('repair_profile', {}, 240_000)), children: 'Repair studio profile' }),
    state?.first.completed && state.first.studio_route && jsxs('div', { children: [
      managing ? jsx(ProviderPicker, { request, onDone: () => { setManaging(false); void refresh() } }) :
        jsx(Button, { disabled: busy, onClick: () => void act(async () => { await request('manage_providers'); setManaging(true) }), children: 'Manage model providers' }),
      state.first.image_decision !== undefined && jsx('div', { children: imaging ? jsx(ImagePicker, { request, onDone: () => { setImaging(false); void refresh() }, onCancel: () => setImaging(false) }) :
        jsx(Button, { disabled: busy, onClick: () => setImaging(true), children: 'Manage image generation' }) }),
      jsx(RemoveTools, { status, removeTools: () => requestAt(binding.current, RPC_REMOVE_TOOLS, {}, 120_000) }),
      jsxs('details', { open: memory.hardwareWanted || undefined, children: [
        jsx('summary', { children: 'Set up my Chromatic' }),
        ...steps.filter(step => step.hardware).map(step => jsxs('section', { children: [
          jsx('h4', { children: step.title }), jsx(hardware[step.id], { ctx, step, status, update, chat })
        ] }, step.id))
      ] })
    ] })
  ] })
}
