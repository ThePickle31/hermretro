// The panel that adds models to the benchmark's lineup: the Build page's provider rail, search, starred models and
// model list, with every model a tick box.
import { jsx, jsxs, useMemo, useRef, useState } from '#sdk'
import { connectProvider, ModelList, ProviderRail, providerMarks, STARRED, starKey, useModelRows, useModelStars } from '#pages/build/index.js'

/** `models` are the chosen pairs; `onToggle(pair)` adds or removes one; `full` says no more can be added;
 *  `settingsHere` whether the app's own settings are those of the profile whose providers are listed. */
export function ModelPanel({ ctx, catalog, models, full, settingsHere, onToggle }) {
  const [tab, setTab] = useState(null)
  const [query, setQuery] = useState('')
  const [stars, toggleStar] = useModelStars(ctx)
  const search = useRef(null)
  const { providers } = catalog
  const marks = useMemo(() => providerMarks(providers), [providers])
  const chosen = useMemo(() => new Set(models.map(pair => starKey(pair.provider, pair.model))), [models])
  const activeTab = tab === STARRED || providers.find(item => item.slug === tab) ? tab : (providers[0]?.slug ?? null)
  const activeProvider = providers.find(item => item.slug === activeTab) ?? null
  const needle = query.trim().toLowerCase()
  const groups = useModelRows(providers, activeTab, needle, stars)
  const count = activeProvider ? (activeProvider.total_models ?? activeProvider.models.length) : 0
  const head = needle
    ? null
    : activeTab === STARRED
      ? [jsx('b', { children: 'Starred' }, 'b')]
      : activeProvider
        ? [jsx('b', { title: activeProvider.name, children: activeProvider.name }, 'b'), jsx('span', { children: `· ${count} ${count === 1 ? 'model' : 'models'}` }, 'n')]
        : null
  const empty = needle
    ? 'No model matches.'
    : activeTab === STARRED
      ? 'No starred models.'
      : catalog.failed
        ? 'Could not list the models.'
        : catalog.known
          ? 'No provider is connected.'
          : 'Loading…'

  return jsxs('div', {
    'aria-label': 'Add models',
    className: 'cs-bm-panel',
    role: 'group',
    children: [
      jsx(ProviderRail, {
        marks,
        onConnect: settingsHere ? connectProvider(() => {}) : null,
        onTab: key => {
          setTab(key)
          setQuery('')
        },
        providers,
        tab: needle ? null : activeTab
      }),
      jsx(ModelList, {
        empty,
        full,
        groups,
        head,
        many: true,
        marks,
        onChoose: row => onToggle({ provider: row.provider, model: row.model }),
        onStar: row => toggleStar(starKey(row.provider, row.model)),
        picked: row => chosen.has(starKey(row.provider, row.model)),
        placeholder: 'Search models',
        query,
        search,
        setQuery,
        stars,
        withProvider: !needle && activeTab === STARRED
      })
    ]
  })
}
