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
    selectedProviders.set({ owner, ids })
  }
}

export function selectedCatalog(catalog, selection) {
  if (!selection || selection.owner !== routingVisit() || !Array.isArray(catalog?.providers)) return catalog
  const { ids } = selection
  const providers = catalog.providers.filter(row => ids.includes(row.slug) || (row.is_user_defined &&
    (ids.includes('custom:' + row.slug) || row.aliases?.some(alias => ids.includes(alias)))))
  return { ...catalog, providers, selectedIds: ids }
}
