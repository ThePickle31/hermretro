// hermretro's own confirm dialog, asked every time, with no chat and no agent turn. The ROM is never sent from here:
// the backend reads it from the game's own records.
import { atom, host, useValue } from '#sdk'
import { askDevice } from './ask.js'
import { followFlash } from './use-device-ops.js'

// { surface, game, step, session?, devices?, diagnostics?, facts? }; step: finding, none, choose, reading,
// confirm, sending.
const FLASH = atom(null)

export const useFlash = () => useValue(FLASH)

// Why an Install entry is disabled, by the `flash.code` the games RPC gives (backend/library/flash_rules.py).
const REASONS = {
  NOT_BUILT: 'Build it first',
  CHANGED: 'Changed since its build',
  ROM_CHANGED: 'ROM changed',
  NO_PROVENANCE: 'No checksum from its author',
  NOT_A_ROM: 'Not a cartridge ROM'
}

export function installBlocked(game, { hardwareOn, busy }) {
  if (!hardwareOn) {
    return 'Needs your Chromatic'
  }

  if (busy) {
    return 'Busy'
  }

  // The device request checks this card's build before looking for a Chromatic.
  if (game.state === 'unchecked') {
    return null
  }

  if (game.flash?.ok === false) {
    return REASONS[game.flash.code] ?? 'Not ready'
  }

  return game.flash || game.rom ? null : 'Build it first'
}

const current = state => FLASH.get() === state

function show(state, changes) {
  const next = { ...state, ...changes }

  FLASH.set(next)
  return next
}

export async function startFlash(game, surface) {
  const state = show({ surface, game }, { step: 'finding' })
  const found = await askDevice('devices', { game: game.id }, 120_000)

  if (!current(state)) {
    if (found.session) {
      void askDevice('cancel', { session: found.session })
    }

    return
  }

  const devices = Array.isArray(found.devices) ? found.devices : []

  if (found.ok !== true || !devices.length) {
    if (found.ok === true || found.code === 'NO_DEVICE') {
      show(state, { step: 'none', diagnostics: found.diagnostics ?? [] })
    } else {
      FLASH.set(null)
      host.notify({ kind: 'error', message: found.error || 'Install on Chromatic could not start.' })
    }

    return
  }

  const chosen = show(state, { step: 'choose', session: found.session, devices, diagnostics: found.diagnostics ?? [] })

  if (devices.length === 1) {
    await chooseDevice(chosen, devices[0].choice)
  }
}

export async function chooseDevice(state, choice) {
  const reading = show(state, { step: 'reading' })
  const facts = await askDevice('confirm', { session: state.session, choice })

  if (!current(reading)) {
    return
  }

  if (facts.ok !== true) {
    closeFlash()
    host.notify({ kind: 'error', message: facts.error || 'The game could not be read.' })
    return
  }

  show(reading, { step: 'confirm', facts })
}

export async function confirmFlash(state) {
  const sending = show(state, { step: 'sending' })
  const answer = await askDevice('flash', { session: state.session, confirm: state.facts.confirm })

  if (current(sending)) {
    FLASH.set(null)
  }

  followFlash(answer.record)

  if (answer.ok !== true) {
    host.notify({ kind: 'error', message: answer.error || 'Install failed.' })
  }
}

/** A scan still running is let finish by the broker. */
export function closeFlash() {
  const state = FLASH.get()

  if (!state || state.step === 'sending') {
    return
  }

  FLASH.set(null)

  if (state.session) {
    void askDevice('cancel', { session: state.session })
  }
}
