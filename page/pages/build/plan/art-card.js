import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { useProjectAssets } from '#pages/build/composer/mentions.js'
import { useInList } from '#pages/build/viewer/piece-list.js'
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
  const [card, awake] = useInList(() => null)
  const scroller = useRef(null)
  const lists = artFilters(assets, notes, since)
  const fresh = new Set(lists.new.map(asset => asset.path))
  const marks = asset => ({ asset, awake, fresh: fresh.has(asset.path), noted: Boolean(notes[asset.path]) })

  if (filter !== 'all' && !lists[filter].length) {
    setFilter('all')
  }

  useEffect(() => {
    if (scroller.current) {
      scroller.current.scrollTop = 0
    }
  }, [filter])

  return jsxs('div', {
    className: 'cs-b-pm-card cs-b-pm-artcard',
    ref: card,
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: assets ? `Art · ${lists.all.length} pieces` : 'Art' }),
      lists.all.length
        ? jsxs('div', {
            className: 'cs-b-pm-art',
            children: [
              jsx(ArtRail, { lists, onPick: setFilter, shown: filter }),
              jsx('div', {
                className: 'cs-b-pm-art-scroll',
                ref: scroller,
                role: 'tabpanel',
                children: KINDS.flatMap(([kind, name]) => {
                  const list = lists[filter].filter(asset => asset.kind === kind)

                  return list.length
                    ? [
                        MIXED.includes(filter) ? jsx('small', { children: name }, `h:${kind}`) : null,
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
