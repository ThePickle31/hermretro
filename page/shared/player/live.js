import { atom } from '#sdk'

// The surface running the one live player: 'page', 'side:<game id>' or null.
export const LIVE_PLAYER = atom(null)

// Each open player's save: null while its frame keeps no battery save, else whether the frame kept it (`kept`) and
// how to let its game run on (`resume`).
export const savers = new Set()

// Each surface's pending claim: how to drop it while the player it takes the game from saves.
const claims = new Map()

/** `change` replaces or removes the live player's frame: it runs once that frame's battery save is kept, the game held
 *  meanwhile. A frame whose save failed or did not answer is kept, its game running on, and `failed` runs. While the
 *  save is pending it returns `drop`: the change is no longer wanted, and the frame's game runs on. */
export function afterSaves(change, failed = () => {}) {
  const saving = [...savers].map(save => save()).filter(Boolean)
  const resume = () => saving.forEach(save => save.resume())

  if (!saving.length) {
    change()
    return undefined
  }

  let wanted = true

  void Promise.all(saving.map(({ kept }) => kept)).then(kept => {
    if (wanted) {
      wanted = false

      if (kept.every(Boolean)) {
        change()
      } else {
        resume()
        failed()
      }
    }
  })

  return () => {
    if (wanted) {
      wanted = false
      resume()
    }
  }
}

/** `surface` takes the player once the frame it replaces kept its save; `failed` runs when that save failed. */
export const claimLive = (surface, failed = () => {}) => {
  if (LIVE_PLAYER.get() !== surface && !claims.has(surface)) {
    const settled = then => () => {
      claims.delete(surface)
      then()
    }
    const drop = afterSaves(settled(() => LIVE_PLAYER.set(surface)), settled(failed))

    if (drop) {
      claims.set(surface, drop)
    }
  }
}

/** `surface` closed: its pending claim is dropped, and it lets go of the player. */
export const releaseLive = surface => {
  claims.get(surface)?.()
  claims.delete(surface)

  if (LIVE_PLAYER.get() === surface) {
    LIVE_PLAYER.set(null)
  }
}

/** `change` takes the player away from `surface`: after its save while that surface plays. */
export const leaveLive = (surface, change) => (LIVE_PLAYER.get() === surface ? afterSaves(change) : change())
