import { Button, host, jsx, jsxs, useQueryClient, useState } from '#sdk'
import { callBackend, describeRequestError, DOCTOR_QUERY } from '#app/backend.js'
import { formatBytes } from '#app/format.js'
import { RPC_REMOVE_TOOLS } from '#app/rpc.js'
import { isUpdating, UPDATING_MESSAGE, useUpdating } from '#app/update/lock.js'

export const REMOVE_TOOLS_QUESTION = 'Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).'

export function useRemoveTools({ status, removeTools }) {
  const queryClient = useQueryClient()
  const [state, setState] = useState('idle') // idle · confirm · working
  const updating = useUpdating()

  const remove = async () => {
    if (isUpdating()) {
      host.notify({ kind: 'error', message: UPDATING_MESSAGE })
      setState('idle')

      return
    }

    setState('working')

    try {
      const data = removeTools ? await removeTools() : (await callBackend(RPC_REMOVE_TOOLS, {}, 120_000)).data

      if (!data?.ok) {
        throw new Error(data?.error || 'The tools could not be removed.')
      }

      host.notify({ kind: 'success', message: `Downloaded tools removed (${formatBytes(data.removed_bytes, { unit: 'MB' })}). Your games are untouched.` })
      setState('idle')
    } catch (error) {
      const { message, notLoaded } = describeRequestError(error)

      // Rechecking the tools can unmount this control. Report the outcome through the same host as success.
      host.notify({ kind: 'error', message: notLoaded ? 'This hermretro backend cannot remove the tools yet. Restart Hermes, then try again.' : message || String(error) })
      setState('idle')
    } finally {
      // Removal may have changed the files even if the final cleanup or reply failed.
      void status.refetch?.()
      void queryClient.resetQueries({ queryKey: DOCTOR_QUERY })
    }
  }

  return { state, updating, ask: () => setState('confirm'), cancel: () => setState('idle'), remove: () => void remove() }
}

export function RemoveTools({ status, removeTools }) {
  const { state, updating, ask, cancel, remove } = useRemoveTools({ status, removeTools })

  return jsxs('div', {
    className: 'cs-col',
    style: { gap: 8 },
    children: [
      state === 'confirm'
        ? jsxs('div', {
            className: 'cs-actions',
            children: [
              jsx('span', { children: REMOVE_TOOLS_QUESTION }),
              jsx(Button, { disabled: updating, onClick: remove, size: 'sm', variant: 'destructive', children: 'Remove' }),
              jsx(Button, { onClick: cancel, size: 'sm', variant: 'ghost', children: 'Cancel' })
            ]
          })
        : jsx('div', {
            children: jsx(Button, {
              disabled: state === 'working' || updating,
              onClick: ask,
              size: 'sm',
              variant: 'ghost',
              children: state === 'working' ? 'Removing…' : 'Remove downloaded tools'
            })
          })
    ]
  })
}
