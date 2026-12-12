// A finish may commit just before a disconnect. Only publish a saved draft after that exact finish.
import { saveDraftModel } from '#app/models/default.js'
import { remember, stored } from '#shared/storage.js'

const key = session => 'pendingProviderDefault:' + session

export function stagePreference(ctx, session, visit, pick, localOnly) {
  const previous = stored(ctx, key(session))
  if (previous?.visit === visit && previous.localOnly === localOnly && JSON.stringify(previous.pick) === JSON.stringify(pick)) {
    return previous.id
  }
  const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)
  const pending = { visit, id, pick, localOnly, before: stored(ctx, 'buildModel') }
  if (!remember(ctx, key(session), pending)) throw new Error('Could not save model preferences.')
  return id
}

export function reconcilePreference(ctx, { session, provider_finish: receipt }) {
  if (!ctx || !session || !receipt) return
  const pending = stored(ctx, key(session))
  if (!pending || pending.visit !== receipt.visit || pending.id !== receipt.id) return
  if (JSON.stringify(stored(ctx, 'buildModel')) === JSON.stringify(pending.before)) saveDraftModel(ctx, pending.pick)
  remember(ctx, key(session), null)
}
