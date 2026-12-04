// The left two columns of the model panel: the provider rail (Starred, each signed-in provider, connect another)
// and the search box with the models of the picked provider, of the search, or the starred ones.
import { Codicon, host, jsx, jsxs, useMemo } from '#sdk'
import { modelName } from './model-names.js'
import { ProviderMark } from './provider-logo.js'

export const STARRED = '*starred'
export const starKey = (provider, model) => `${provider}:${model}`

/** The rows the middle column shows: one group per provider while searching, else the picked tab's models. */
export function useModelRows(providers, tab, needle, stars) {
  return useMemo(() => {
    const row = (item, model) => ({ model, provider: item.slug, providerName: item.name, caps: item.capabilities?.[model] ?? null })

    if (needle) {
      return providers
        .map(item => ({
          name: item.name,
          rows: item.models
            .filter(model => model.toLowerCase().includes(needle) || modelName(model).name.toLowerCase().includes(needle))
            .map(model => row(item, model))
        }))
        .filter(group => group.rows.length)
    }

    if (tab === STARRED) {
      return [{ name: null, rows: providers.flatMap(item => item.models.filter(model => stars.has(starKey(item.slug, model))).map(model => row(item, model))) }]
    }

    const item = providers.find(provider => provider.slug === tab)

    return item ? [{ name: null, rows: item.models.map(model => row(item, model)) }] : []
  }, [providers, tab, needle, stars])
}

export function ProviderRail({ providers, marks, tab, onTab, onConnect }) {
  const tile = (key, label, mark, extra = {}) =>
    jsxs(
      'button',
      {
        'aria-label': label,
        'aria-pressed': tab === key,
        className: `cs-b-mp-tile${extra.className ? ` ${extra.className}` : ''}`,
        onClick: () => onTab(key),
        title: label,
        type: 'button',
        children: [mark, jsx('span', { className: 'cs-sr cs-b-mp-pname', children: label })]
      },
      key
    )

  return jsxs('div', {
    'aria-label': 'Providers',
    className: 'cs-b-mp-rail',
    role: 'group',
    children: [
      tile(STARRED, 'Starred', jsx(Codicon, { name: 'star-full', size: 14 }), { className: 'cs-b-mp-starred' }),
      jsx('span', { 'aria-hidden': true, className: 'cs-b-mp-sep' }),
      ...providers.map(item => tile(item.slug, item.name, jsx(ProviderMark, { className: 'cs-b-mp-pmark', letters: marks.get(item.slug), slug: item.slug }), { className: 'cs-b-mp-prov' })),
      jsx('span', { className: 'cs-grow' }),
      // Left out where the app's settings are not those of the profile whose providers are listed.
      onConnect
        ? jsx('button', {
            'aria-label': 'Connect another provider',
            className: 'cs-b-mp-tile',
            onClick: onConnect,
            title: 'Connect another provider',
            type: 'button',
            children: jsx(Codicon, { name: 'add', size: 14 })
          })
        : null
    ]
  })
}

function ModelRow({ row, mark, on, many, closed, starred, withProvider, onChoose, onStar }) {
  const label = modelName(row.model)

  return jsxs('div', {
    className: `cs-b-mp-item${on ? ' on' : ''}${starred ? ' starred' : ''}`,
    children: [
      jsxs('button', {
        'aria-selected': on,
        className: 'cs-b-mp-row',
        disabled: closed,
        onClick: () => onChoose(row),
        role: 'option',
        title: `${row.model} · ${row.providerName}`,
        type: 'button',
        children: [
          // Where several can be picked every row shows its box, ticked or not.
          many ? jsx('span', { 'aria-hidden': true, className: 'cs-b-mp-tick', children: on ? jsx(Codicon, { name: 'check', size: 11 }) : null }) : null,
          jsx(ProviderMark, { className: 'cs-b-mp-glyph', letters: mark, slug: row.provider }),
          // The starred list mixes providers: each row names its own under the model.
          withProvider
            ? jsxs('span', { className: 'cs-b-mp-label two', children: [jsx('span', { children: label.name }), jsx('small', { className: 'cs-b-mp-from', children: row.providerName })] })
            : jsx('span', { className: 'cs-b-mp-label', children: label.name }),
          ...label.tags.map(tag => jsx('span', { className: 'cs-b-mp-tag', children: tag }, tag)),
          on && !many ? jsx('span', { className: 'cs-b-mp-check', children: jsx(Codicon, { name: 'check', size: 12 }) }) : null
        ]
      }),
      jsx('button', {
        'aria-label': starred ? `Unstar ${label.name}` : `Star ${label.name}`,
        'aria-pressed': starred,
        className: 'cs-b-mp-star',
        onClick: () => onStar(row),
        title: starred ? 'Unstar' : 'Star',
        type: 'button',
        children: jsx(Codicon, { name: starred ? 'star-full' : 'star-empty', size: 12 })
      })
    ]
  })
}

/** The middle column. `groups` come from useModelRows; `head` names what is listed; `picked(row)` says whether a
 *  row is chosen (`many` when more than one can be: each row then shows a tick box, and `full` says no more can be
 *  added); `withProvider` names each row's provider (the starred list mixes them). */
export function ModelList({ groups, marks, head, search, query, setQuery, placeholder, picked, many = false, full = false, stars, onChoose, onStar, empty, withProvider }) {
  const first = groups[0]?.rows[0]

  return jsxs('div', {
    className: 'cs-b-mp-models',
    children: [
      jsxs('label', {
        className: 'cs-b-mp-search',
        children: [
          jsx(Codicon, { name: 'search', size: 12 }),
          jsx('input', {
            'aria-label': 'Search models',
            onChange: event => setQuery(event.target.value),
            onKeyDown: event => {
              if (event.key === 'Enter' && first && !(full && !picked(first))) {
                event.preventDefault()
                onChoose(first)
              }
            },
            placeholder,
            ref: search,
            value: query
          })
        ]
      }),
      head ? jsx('div', { className: 'cs-b-mp-head', children: head }) : null,
      jsx('div', {
        'aria-multiselectable': many || undefined,
        className: 'cs-b-mp-list',
        role: 'listbox',
        children: groups.some(group => group.rows.length)
          ? groups.flatMap(group => [
              group.name ? jsx('div', { className: 'cs-b-mp-group', children: group.name }, `g:${group.name}`) : null,
              ...group.rows.map(row =>
                jsx(
                  ModelRow,
                  {
                    closed: full && !picked(row),
                    many,
                    mark: marks.get(row.provider),
                    on: picked(row),
                    onChoose,
                    onStar,
                    row,
                    starred: stars.has(starKey(row.provider, row.model)),
                    withProvider
                  },
                  starKey(row.provider, row.model)
                )
              )
            ])
          : jsx('p', { className: 'cs-faint', children: empty })
      })
    ]
  })
}

export const connectProvider = close => () => {
  close()
  host.navigate?.('/settings?tab=providers')
}
