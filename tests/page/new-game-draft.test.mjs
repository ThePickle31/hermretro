import assert from 'node:assert/strict'
import test from 'node:test'

import { registerAliases } from './aliases.mjs'

registerAliases()

const { NEW_GAME_DRAFT, clearNewGameDraft, editNewGameDraft, restoreNewGameDraft } = await import('../../page/pages/build/new-game-draft.js')
const { noProviderReady } = await import('../../page/pages/build/composer/provider-notice.js')

const memory = initial => {
  const kept = { ...initial }

  return { kept, storage: { get: (key, fallback) => kept[key] ?? fallback, set: (key, value) => { kept[key] = value } } }
}

test('a draft left on an earlier visit comes back with the plugin', () => {
  const { storage } = memory({ buildNewGame: { idea: 'a moth who collects lamps', plan: true } })

  restoreNewGameDraft({ storage })
  assert.equal(NEW_GAME_DRAFT.get().idea, 'a moth who collects lamps')
  assert.equal(NEW_GAME_DRAFT.get().plan, true)
})

test('a started game clears the draft, in memory and in storage', () => {
  const { kept, storage } = memory({})

  restoreNewGameDraft({ storage })
  editNewGameDraft({ idea: 'something', plan: true })
  clearNewGameDraft(NEW_GAME_DRAFT.get().rev)
  assert.equal(NEW_GAME_DRAFT.get().idea, '')
  assert.equal(NEW_GAME_DRAFT.get().plan, false)
  assert.equal(kept.buildNewGame, null)
})

test('a start clears only the draft it sent: a newer idea written meanwhile stays', () => {
  const { kept, storage } = memory({})

  restoreNewGameDraft({ storage })
  editNewGameDraft({ idea: 'the idea being sent', plan: false })
  const sent = NEW_GAME_DRAFT.get().rev

  editNewGameDraft({ idea: 'a second idea, written while the first one started' })
  clearNewGameDraft(sent)
  assert.equal(NEW_GAME_DRAFT.get().idea, 'a second idea, written while the first one started')
  assert.deepEqual(kept.buildNewGame, { idea: 'a second idea, written while the first one started', plan: false })
})

test('New Game opens with the saved Start with, and goes back to it after a start', () => {
  const { kept, storage } = memory({ buildStartWith: 'plan' })

  restoreNewGameDraft({ storage })
  assert.equal(NEW_GAME_DRAFT.get().plan, true)
  editNewGameDraft({ idea: 'a heron who fishes at night', plan: false })
  clearNewGameDraft(NEW_GAME_DRAFT.get().rev)
  assert.equal(NEW_GAME_DRAFT.get().plan, true)
  assert.equal(kept.buildNewGame, null)

  restoreNewGameDraft({ storage: memory({}).storage })
})

test('the provider notice shows only when Hermes listed providers and none is signed in with a model', () => {
  assert.equal(noProviderReady(undefined), false, 'unknown while loading')
  assert.equal(noProviderReady({}), false, 'an older Hermes without a provider list')
  assert.equal(noProviderReady({ providers: [] }), true)
  assert.equal(noProviderReady({ providers: [{ slug: 'anthropic', authenticated: false, models: ['m'] }] }), true)
  assert.equal(noProviderReady({ providers: [{ slug: 'openai-codex', authenticated: true, models: [] }] }), true, 'signed in with no model')
  assert.equal(noProviderReady({ providers: [{ slug: 'openai-codex', authenticated: true, models: ['gpt'] }] }), false)
})
