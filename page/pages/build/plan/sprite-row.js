import { jsx, jsxs } from '#sdk'
import { useInList } from '#pages/build/viewer/piece-list.js'
import { artMarks } from './art-tile.js'
import { SpriteSet } from './sprite-set.js'

export function SpriteRow({ asset, awake, fresh, noted }) {
  const [ref, near] = useInList()

  return jsx('div', {
    className: 'cs-b-pm-set',
    ref,
    children: [
      jsxs('b', { children: [jsx('span', { children: asset.name }, 'name'), ...artMarks({ fresh, noted })] }, 'name'),
      near ? jsx(SpriteSet, { asset, awake }, 'states') : null
    ]
  })
}
