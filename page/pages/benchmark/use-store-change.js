import { useState } from '#sdk'

export function useStoreChange({ call, store, reread }) {
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(null)

  const ask = async (method, params) => {
    setBusy(true)
    setProblem(null)

    try {
      const answer = await call(method, { store, ...params })

      if (answer?.ok) {
        return answer
      }

      setProblem(answer?.error || 'That did not work.')

      if (answer?.code === 'STORE_CHANGED' || answer?.code === 'FLAG_OFF') {
        reread()
      }
    } catch (error) {
      setProblem(String(error?.message ?? error))
    } finally {
      setBusy(false)
    }

    return null
  }

  return { busy, problem, forget: () => setProblem(null), ask }
}
