import { Button, jsx, jsxs, useEffect, useState } from '#sdk'
import { studioChat } from '#app/chat-insert.js'
import { FirmwareBody, DevModeBody, DeviceSoftwareBody, HardwareBody } from '#app/setup/hardware-steps.js'
import { RemoveTools } from '#app/setup/remove-tools.js'
import { computeSteps, useSetupMemory } from '#app/setup/steps.js'
import { ImagePicker } from './image.js'
import { ProviderPicker } from './providers.js'
import { bindingCurrent, repairable } from './route.js'
import { useStudioSetup } from './use-studio-setup.js'
import { BASE_CSS } from '#shared/styles/base.css.js'
import { HARDWARE_STEPS_CSS } from '#app/setup/hardware-steps.css.js'
import { FIRST_RUN_CSS } from './first-run.css.js'

const hardware = { firmware: FirmwareBody, devmode: DevModeBody, devicecli: DeviceSoftwareBody, hardware: HardwareBody }
export function SetupSettings({ ctx }) {
  const [managing, setManaging] = useState(false)
  const [imaging, setImaging] = useState(false)
  const [memory, update] = useSetupMemory(ctx)
  const { state, error, busy, binding, connection, profile, refresh, request, read, act, removeTools, restartNeeded } = useStudioSetup({ ctx })
  useEffect(() => {
    setManaging(false)
    setImaging(false)
  }, [connection, profile])
  const studio = binding.current
  const chat = studio?.data.studio_route ? studioChat(studio.route, () => binding.current === studio && bindingCurrent(studio)) : undefined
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
      managing ? jsx(ProviderPicker, { ctx, request, read, restartNeeded, skipOnLeave: true, onDone: () => { setManaging(false); void refresh() } }) :
        jsx(Button, { disabled: busy, onClick: () => setManaging(true), children: 'Manage model providers' }),
      state.first.image_decision !== undefined && jsx('div', { children: imaging ? jsx(ImagePicker, { request, read, onDone: () => { setImaging(false); void refresh() }, onCancel: () => setImaging(false) }) :
        jsx(Button, { disabled: busy, onClick: () => setImaging(true), children: 'Manage image generation' }) }),
      jsx(RemoveTools, { status, removeTools }),
      jsxs('details', { open: memory.hardwareWanted || undefined, children: [
        jsx('summary', { children: 'Set up my Chromatic' }),
        ...steps.filter(step => step.hardware).map(step => jsxs('section', { children: [
          jsx('h4', { children: step.title }), jsx(hardware[step.id], { ctx, step, status, update, chat })
        ] }, step.id))
      ] })
    ] })
  ] })
}
