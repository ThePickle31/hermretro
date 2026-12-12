// Only studios created with explicit provider selection restrict New Game. Existing chats keep their routes.
import { atom } from '#sdk'
import { routingVisit } from '#app/routing.js'

export const selectedProviders = atom(null)

export function recordProviders(owner, ids) {
  if (owner !== routingVisit()) return
  const previous = selectedProviders.get()
  if (!ids?.length) {
    if (previous) selectedProviders.set(null)
  } else if (previous?.owner !== owner || JSON.stringify(ids) !== JSON.stringify(previous.ids)) {
    selectedProviders.set({ owner, ids, token: Symbol() })
  }
}

// Resolve against the entire catalog before filtering. A display alias alone must be unique.
export function confirmedProvider(rows, id) {
  const exact = rows.find(row => row.slug === id)
  if (exact || !id?.startsWith('custom:')) return exact
  const named = rows.find(row => row.is_user_defined && 'custom:' + row.slug === id)
  if (named) return named
  const aliases = rows.filter(row => row.is_user_defined && row.aliases?.includes(id))
  return aliases.length === 1 ? aliases[0] : null
}

export function selectedCatalog(catalog, selection) {
  if (!selection || selection.owner !== routingVisit()) return catalog
  const rows = Array.isArray(catalog?.providers) ? catalog.providers : []
  const resolved = new Map(selection.ids.map(id => [id, confirmedProvider(rows, id)]))
  const allowed = new Set(resolved.values())
  const providers = rows.filter(row => allowed.has(row))
  return { ...catalog, providers, resolved, token: selection.token }
}

export function allowedDraft(catalog, pick) {
  if (!pick?.model || !pick.provider || pick.provider === 'auto') return false
  if (!catalog?.resolved) return true
  const row = catalog.resolved.get(pick.provider) ?? catalog.providers.find(entry => entry.slug === pick.provider)
  return row?.authenticated && row.models?.includes(pick.model)
}

export function requireDraftRoute(catalog, pick) {
  const selection = selectedProviders.get()
  if (!selection && !catalog?.token) return
  if (selection?.owner !== routingVisit() || selection.token !== catalog?.token || !allowedDraft(catalog, pick)) {
    throw new Error('Choose an available model from your selected providers.')
  }
}
