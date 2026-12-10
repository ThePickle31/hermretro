import { host, useQueryClient, useState } from '#sdk'
import { callStudioOnly, STATUS_QUERY, studioError } from '#app/backend.js'
import { RPC_PLUGIN_SETTING } from '#app/rpc.js'
import { pickRow } from './pick.js'

const SWITCH = [{ id: true, label: 'On' }, { id: false, label: 'Off' }]

export function usePluginSetting({ status, setting, label }) {
  const client = useQueryClient()
  const [answer, setAnswer] = useState(null)
  const settings = answer?.over === status ? answer.settings : status

  const choose = async value => {
    const saved = await callStudioOnly(RPC_PLUGIN_SETTING, { key: setting, value })
      .catch(error => ({ ok: false, error: studioError(error, 'change this setting') }))

    if (!saved?.ok) {
      host.notify({ kind: 'error', message: saved?.error || 'The setting could not be changed.' })
      return
    }

    setAnswer({ over: status, settings: saved.settings })
    void client.invalidateQueries({ queryKey: STATUS_QUERY })
  }

  return pickRow({ id: setting, label, choices: SWITCH, current: Boolean(settings?.[setting]), choose: value => void choose(value) })
}
