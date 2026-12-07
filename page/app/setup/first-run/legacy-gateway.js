// The new Desktop page may load before its gateway has activated the files on disk.
import { host, jsx, jsxs, useState } from '#sdk'
import { PLUGINS_HREF, STUDIO_PROFILE } from '#app/ids.js'
import { RPC_INSTALL } from '#app/rpc.js'
import { routeProfile } from '#app/routing.js'
import { confirmedInstall, INSTALL_STATUS_UNKNOWN } from '#app/setup/install/install-status.js'
import { busyChats, busySentence, runReload } from '#app/update/flow.js'
import { bindingCurrent, requestAt } from './route.js'

async function activate(binding) {
  const { status } = binding.data
  const profile = routeProfile(binding.route) ?? binding.owner.profile
  if (status.profile?.studio?.exists && !status.profile?.is_studio && profile !== STUDIO_PROFILE) {
    throw new Error('Reconnect the hermretro profile before loading the update.')
  }
  const route = binding.activationRoute
  if (!route) throw new Error('Restart Hermes to load the updated plugin.')
  await reloadPlugin(binding, { profile, route }, () => {
    if (!bindingCurrent(binding)) throw new Error('The studio connection changed.')
  })
}

/** Reload the plugin in `studio` ({ profile, route }) once nothing is being built or installed there. */
export async function reloadPlugin(binding, studio, loadedNow) {
  const result = await runReload({ install: null, studio, busy: () => busyChats(studio), loadedNow,
    confirmInstallIdle: async () => {
      const data = await requestAt({ ...binding, route: studio.route }, RPC_INSTALL, { action: 'status' })
      if (!confirmedInstall(data)) return INSTALL_STATUS_UNKNOWN
      return data.install.state === 'running' || data.install.elsewhere || data.install.worker_left ? 'The game tools are being installed.' : null
    }
  })
  if (result.kind === 'busy') throw new Error(busySentence(result.chats, 'reload'))
  if (result.kind === 'failed') throw new Error(result.error)
  if (result.kind === 'restart') {
    throw Object.assign(new Error('Restart Hermes to load the updated plugin.'), { code: 'RESTART_REQUIRED' })
  }
}

export function LegacyGateway({ binding, reload }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const load = async () => {
    setBusy(true)
    try {
      await activate(binding)
      if (bindingCurrent(binding)) reload()
    } catch (err) {
      if (bindingCurrent(binding)) setError(err.message)
    } finally { setBusy(false) }
  }
  return jsxs('section', { className: 'cs-fr-state', children: [
    jsx('h2', { children: 'Load the current HermRetro plugin' }),
    error && jsx('p', { role: 'alert', children: error }),
    binding?.data.status.restart_needed && jsx('button', { disabled: busy, onClick: load, children: 'Load updated plugin' }),
    jsx('button', { disabled: busy, onClick: () => host.navigate(PLUGINS_HREF), children: 'Open plugin settings' }),
    jsx('button', { disabled: busy, onClick: reload, children: 'Check again' })
  ] })
}
