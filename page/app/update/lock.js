// Everything that starts work checks it in its handler and greys its control out: nothing new starts while the
// update swaps and reloads the plugin.
import { atom, useValue } from '#sdk'

export const UPDATE_LOCK = atom(false)

export function isUpdating() {
  return Boolean(UPDATE_LOCK.get())
}

export function useUpdating() {
  return Boolean(useValue(UPDATE_LOCK))
}

export function setUpdating(active) {
  UPDATE_LOCK.set(Boolean(active))
}

export const UPDATING_MESSAGE = 'hermretro is updating. You can start again in a moment.'
