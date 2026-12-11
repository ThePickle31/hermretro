import { atom } from '#sdk'

// The surface running the one live player: 'page', 'side:<game id>' or null.
export const LIVE_PLAYER = atom(null)

// Each open player's save: null while its frame keeps no battery save, else whether the frame kept it (`kept`) and
// how to let its game run on (`resume`).
export const savers = new Set()

/** `change` replaces or removes the live player's frame: it runs once that frame's battery save is kept, the game held
 *  meanwhile. A frame whose save failed or did not answer is kept, its game running on. */
export function afterSaves(change) {
  const saving = [...savers].map(save => save()).filter(Boolean)

  if (!saving.length) {
    change()
  } else {
    void Promise.all(saving.map(({ kept }) => kept)).then(kept => (kept.every(Boolean) ? change() : saving.forEach(({ resume }) => resume())))
  }
}

export const claimLive = surface => {
  if (LIVE_PLAYER.get() !== surface) {
    afterSaves(() => LIVE_PLAYER.set(surface))
  }
}

export const releaseLive = surface => {
  if (LIVE_PLAYER.get() === surface) {
    LIVE_PLAYER.set(null)
  }
}

/** `change` takes the player away from `surface`: after its save while that surface plays. */
export const leaveLive = (surface, change) => (LIVE_PLAYER.get() === surface ? afterSaves(change) : change())
