// A change the owner asks of the benchmark's store by a click (saving or deleting a prompt or a lineup): one at a
// time, with the reason under the box when the store refuses it.
import { useState } from '#sdk'

/** `{ busy, problem, forget, ask }`: `ask(method, params)` resolves to the store's answer when it kept the change,
 *  else null with `problem` set; a store that is no longer this one is read again (`reread`). */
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
