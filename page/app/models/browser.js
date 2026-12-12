import { jsx, useState } from '#sdk'
import { remember, stored } from '#shared/storage.js'
import { ModelList, ProviderRail, STARRED, starKey, useModelRows } from './list.js'

/** Starred models (`provider:model`), kept in the page's storage: Hermes's own starred list is not open to plugins. */
export function useModelStars(ctx) {
  const [stars, setStars] = useState(() => {
    const saved = stored(ctx, 'buildModelStars', [])

    return new Set(Array.isArray(saved) ? saved : [])
  })

  const toggle = key => {
    const next = new Set(stars)

    if (next.has(key)) {
      next.delete(key)
    } else {
      next.add(key)
    }

    setStars(next)

    remember(ctx, 'buildModelStars', [...next])
  }

  return [stars, toggle]
}

export function useModelBrowse(providers, stars, home = null) {
  const [tab, setTab] = useState(null)
  const [query, setQuery] = useState('')
  const activeTab = tab === STARRED || providers.find(item => item.slug === tab) ? tab : (home ?? providers[0]?.slug ?? null)
  const needle = query.trim().toLowerCase()
  const groups = useModelRows(providers, activeTab, needle, stars)
  const openTab = key => {
    setTab(key)
    setQuery('')
  }

  return { activeTab, groups, needle, openTab, query, setQuery }
}

function listHead({ activeTab, needle }, provider, narrow, starredNote) {
  if (needle) {
    return null
  }

  if (activeTab === STARRED) {
    return [jsx('b', { children: 'Starred' }, 'b'), narrow || !starredNote ? null : jsx('span', { children: `· ${starredNote}` }, 'n')]
  }

  if (!provider) {
    return null
  }

  const count = provider.total_models ?? provider.models.length

  return [jsx('b', { title: provider.name, children: provider.name }, 'b'), jsx('span', { children: narrow ? `· ${count}` : `· ${count} ${count === 1 ? 'model' : 'models'}` }, 'n')]
}

function listEmpty({ activeTab, needle }, starredEmpty, failed, known) {
  if (needle) {
    return 'No model matches.'
  }

  if (activeTab === STARRED) {
    return starredEmpty
  }

  return failed ? 'Could not list the models.' : known ? 'No provider is connected.' : 'Loading…'
}

export function ModelBrowser({ browse, providers, marks, stars, onStar, search, picked, onChoose, onConnect, starredNote = null, starredEmpty, failed, known, narrow = false, many = false, full = false }) {
  const { activeTab, groups, needle, openTab, query, setQuery } = browse
  const provider = providers.find(item => item.slug === activeTab) ?? null

  return [
    jsx(ProviderRail, { marks, onConnect, onTab: openTab, providers, tab: needle ? null : activeTab }, 'rail'),
    jsx(
      ModelList,
      {
        empty: listEmpty(browse, starredEmpty, failed, known),
        full,
        groups,
        head: listHead(browse, provider, narrow, starredNote),
        many,
        marks,
        onChoose,
        onStar: row => onStar(starKey(row.provider, row.model)),
        picked,
        placeholder: 'Search models',
        query,
        search,
        setQuery,
        stars,
        withProvider: !needle && activeTab === STARRED
      },
      'list'
    )
  ]
}
