import { host, useQueryClient, useState } from '#sdk'
import { callStudioOnly, STATUS_QUERY, studioError } from '#app/backend.js'
import { RPC_PLUGIN_SETTING } from '#app/rpc.js'
import { infoRow, toggleRow } from './rows.js'

export function useHermesSetting({ studio, setting, label, forcedOn = false, gap }) {
  const { status } = studio
  const client = useQueryClient()
  const [answer, setAnswer] = useState(null)
  const settings = answer && answer.over === status ? answer.settings : status
  const value = settings?.[setting]

  const set = async next => {
    const saved = await callStudioOnly(RPC_PLUGIN_SETTING, { key: setting, value: next })
      .catch(error => ({ ok: false, error: studioError(error, 'change this setting') }))

    if (!saved?.ok) {
      host.notify({ kind: 'error', message: saved?.error || 'The setting could not be changed.' })
      return
    }

    setAnswer({ over: status, settings: saved.settings })
    void client.invalidateQueries({ queryKey: STATUS_QUERY })
  }

  if (forcedOn) {
    return toggleRow({ id: setting, label, gap, on: true, locked: true })
  }

  if (typeof value !== 'boolean') {
    return infoRow({ id: setting, label, gap })
  }

  return toggleRow({ id: setting, label, gap, on: value, set: next => void set(next) })
}
