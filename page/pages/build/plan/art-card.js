import { jsx, jsxs, useState } from '#sdk'
import { useProjectAssets } from '#pages/build/composer/mentions.js'
import { ArtRail } from './art-rail.js'
import { ArtTile } from './art-tile.js'
import { SpriteRow } from './sprite-row.js'

const KINDS = [
  ['sprite', 'Sprites'],
  ['background', 'Backgrounds'],
  ['ui', 'Interface']
]
const MIXED = ['all', 'new', 'noted']

export const notesMessage = notes =>
  ['Notes on the art:', ...Object.entries(notes).map(([path, note]) => `- ${note.name} (${path}): ${note.text}`)].join('\n')

export const lastSaid = items => items?.findLast(item => item.kind === 'user' && !item.notice && !item.helperNotice)?.at ?? null

export function artFilters(assets, notes, since) {
  const pieces = (assets || []).filter(asset => KINDS.some(([kind]) => kind === asset.kind))

  return {
    all: pieces,
    ...Object.fromEntries(KINDS.map(([kind]) => [kind, pieces.filter(asset => asset.kind === kind)])),
    new: pieces.filter(asset => since != null && asset.modifiedAt * 1000 > since),
    noted: pieces.filter(asset => notes[asset.path])
  }
}

export function ArtCard({ game, notes, since }) {
  const assets = useProjectAssets(game?.id, game?.sourceDigest)
  const [filter, setFilter] = useState('all')
  const lists = artFilters(assets, notes, since)
  const shown = lists[filter].length ? filter : 'all'
  const fresh = new Set(lists.new.map(asset => asset.path))
  const marks = asset => ({ asset, fresh: fresh.has(asset.path), noted: Boolean(notes[asset.path]) })

  return jsxs('div', {
    className: 'cs-b-pm-card cs-b-pm-artcard',
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: assets ? `Art · ${lists.all.length} pieces` : 'Art' }),
      lists.all.length
        ? jsxs('div', {
            className: 'cs-b-pm-art',
            children: [
              jsx(ArtRail, { lists, onPick: setFilter, shown }),
              jsx('div', {
                className: 'cs-b-pm-art-scroll',
                role: 'tabpanel',
                children: KINDS.flatMap(([kind, name]) => {
                  const list = lists[shown].filter(asset => asset.kind === kind)

                  return list.length
                    ? [
                        MIXED.includes(shown) ? jsx('small', { children: name }, `h:${kind}`) : null,
                        ...list.map(asset => jsx(kind === 'sprite' ? SpriteRow : ArtTile, marks(asset), asset.path))
                      ]
                    : []
                })
              })
            ]
          })
        : null
    ]
  })
}
