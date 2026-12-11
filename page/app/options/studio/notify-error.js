import { host, useEffect } from '#sdk'

export function useNotifyError(error) {
  useEffect(() => {
    if (error) host.notify({ kind: 'error', message: error })
  }, [error])
}
