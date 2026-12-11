import { jsx, useEffect, useRef } from '#sdk'
import { useHermesSetting } from '#app/options/hermes-setting.js'
import { OptionsDialog } from '#app/options/menu/options-dialog.js'
import { actionRow, infoRow, screenRow } from '#app/options/rows.js'
import { repairable } from '#app/setup/first-run/route.js'
import { afterSkip, skipProviders } from '#app/setup/first-run/use-provider-picker.js'
import { useImageProvider } from '#app/setup/first-run/use-image-provider.js'
import { useStudioSetup } from '#app/setup/first-run/use-studio-setup.js'
import { REMOVE_TOOLS_QUESTION, useRemoveTools } from '#app/setup/remove-tools.js'
import { IMAGES_SCREEN } from './images-screen.js'
import { useNotifyError } from './notify-error.js'
import { PROVIDERS_SCREEN } from './providers-screen.js'
import { RESET_SCREEN } from './reset-screen.js'

function RemoveDialog({ removal }) {
  return jsx(OptionsDialog, {
    title: 'Remove downloaded tools',
    onCancel: removal.cancel,
    actions: [
      { label: 'Cancel', run: removal.cancel },
      { label: 'Remove', danger: true, disabled: removal.updating, run: removal.remove }
    ],
    children: jsx('p', { children: REMOVE_TOOLS_QUESTION })
  })
}

function useStudioRows({ studio }) {
  const setup = useStudioSetup({ checks: false })
  const held = useRef(null)
  const settled = useRef(false)
  const removal = useRemoveTools({ status: { refetch: setup.refresh }, removeTools: () => held.current.removeTools() })
  const first = setup.state?.first
  const live = Boolean(first?.completed && first.studio_route)
  const images = live && first.image_decision !== undefined
  const imageProvider = useImageProvider({ request: setup.request, ready: images })
  const repair = first?.state === 'repair'
  const run = (action, timeout) => () => !setup.busy && void setup.act(() => setup.request(action, {}, timeout))

  useNotifyError(setup.error)

  useEffect(() => {
    if (!live || first.provider_decision !== 'pending') return
    if (settled.current) skipProviders(() => setup.request('skip_providers'))
    else void afterSkip().then(setup.refresh)
    settled.current = true
  }, [setup.state])

  return {
    rows: [
      useHermesSetting({ studio, setting: 'auto_update', label: 'Auto update' }),
      infoRow({ id: 'version', label: 'Version', value: studio.status?.plugin?.version ?? '' }),
      live && screenRow({ id: 'providers', label: 'Model providers', gap: true, screen: PROVIDERS_SCREEN }),
      images && screenRow({ id: 'images', label: 'Image generation', value: imageProvider, screen: IMAGES_SCREEN }),
      actionRow({
        id: 'tools',
        label: 'Game tools',
        value: repair ? 'Repair' : first?.completed ? 'Ready' : '',
        tone: repair ? 'warn' : 'good',
        gap: true,
        run: repair ? run('retry_install') : live ? run('verify') : null
      }),
      repairable(first) && actionRow({ id: 'profile', label: 'Studio profile', value: 'Repair', tone: 'warn', run: run('repair_profile', 240_000) }),
      live && actionRow({ id: 'remove', label: 'Remove downloaded tools', run: removal.state === 'idle' ? () => { held.current = setup.hold(); removal.ask() } : null }),
      screenRow({ id: 'reset', label: 'Factory reset', tone: 'danger', gap: true, screen: RESET_SCREEN })
    ],
    dialog: removal.state === 'confirm' && jsx(RemoveDialog, { removal })
  }
}

export const STUDIO_TAB = { id: 'studio', label: 'Studio', useRows: useStudioRows }
