// A library game's battery save, kept by the player server as a Chromatic keeps it through power-off. Each write of
// the player's cartridge RAM goes to `codex-save` with the revision it replaces, one at a time; the bytes the server
// already holds are never sent again, and nothing is sent once the server refused a write (another player of the
// game saved since, or the game is gone).

// GB Studio's player keeps the cartridge's RAM under this key, as a JSON array of its bytes.
export const SAVE_KEY = 'extram'
// The most a browser sends after its document is gone.
const KEEPALIVE_BYTES = 64 * 1024
const RUNTIME_READY = 'hermretro-player-runtime'
const RESTART = '.codex-game-view [data-action="restart"]'

/** `save` (base64, empty without one) at `saveRevision`, from the shim's script tag; null for a frame that keeps none. */
export function batterySave({ save, saveRevision }) {
  if (save === undefined) {
    return null
  }

  let revision = saveRevision
  let held = save ? JSON.stringify(Array.from(atob(save), character => character.charCodeAt(0))) : null
  let wanted = held
  let refused = false
  let running = null
  let vm = null

  const send = async value => {
    const body = Uint8Array.from(JSON.parse(value))

    try {
      const response = await fetch(`./codex-save?revision=${encodeURIComponent(revision)}`, { method: 'POST', body, keepalive: body.length <= KEEPALIVE_BYTES })
      const answer = response.ok ? await response.json() : null

      refused = response.status === 409

      if (typeof answer?.revision !== 'string') {
        return false
      }

      revision = answer.revision
      held = value

      return true
    } catch {
      return false
    }
  }

  const run = async () => {
    while (!refused && wanted !== held) {
      if (!(await send(wanted))) {
        return
      }
    }
  }

  const drain = () => {
    running ??= run().finally(() => {
      running = null
    })

    return running
  }

  /** Resolves once the player's newest cartridge RAM has its answer. */
  const flush = () => {
    if (vm?.extRamUpdated) {
      vm.extRamUpdated = false
      vm.updateExtRam()
    }

    return drain()
  }

  addEventListener(RUNTIME_READY, ({ detail }) => {
    vm = detail.vm
  }, { once: true })
  addEventListener('pagehide', flush)

  // The player's Restart reloads the frame at once: it goes ahead once the save it would lose has its answer.
  let restarting = false

  document.addEventListener('click', event => {
    const restart = event.target?.closest?.(RESTART)

    if (restart && !restarting) {
      event.stopImmediatePropagation()
      event.preventDefault()
      void flush().then(() => {
        restarting = true
        restart.click()
        restarting = false
      })
    }
  }, true)

  return {
    seed: held,
    write(value) {
      if (JSON.parse(value).length) {
        wanted = value
        void drain()
      }
    },
    flush
  }
}
