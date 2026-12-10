import { host, useQueryClient, useState } from '#sdk'
import { callStudioOnly, STATUS_QUERY, studioError } from '#app/backend.js'
import { RPC_PLUGIN_SETTING } from '#app/rpc.js'
import { pickRow } from './pick.js'

const SWITCH = [{ id: true, label: 'On' }, { id: false, label: 'Off' }]

export function usePluginSetting({ status, setting, label, forcedOn = false }) {
  const client = useQueryClient()
  const [answer, setAnswer] = useState(null)
  const settings = answer && answer.over === status ? answer.settings : status
  const value = settings?.[setting]

  const choose = async next => {
    const saved = await callStudioOnly(RPC_PLUGIN_SETTING, { key: setting, value: next })
      .catch(error => ({ ok: false, error: studioError(error, 'change this setting') }))

    if (!saved?.ok) {
      host.notify({ kind: 'error', message: saved?.error || 'The setting could not be changed.' })
      return
    }

    setAnswer({ over: status, settings: saved.settings })
    void client.invalidateQueries({ queryKey: STATUS_QUERY })
  }

  if (forcedOn || typeof value !== 'boolean') {
    return { id: setting, label, value: forcedOn ? 'On' : '', change: null }
  }

  return pickRow({ id: setting, label, choices: SWITCH, current: value, choose: next => void choose(next) })
}
