import { jsx, jsxs } from '#sdk'
import { useInList } from '#pages/build/viewer/piece-list.js'
import { artMarks } from './art-tile.js'
import { SpriteSet } from './sprite-set.js'

export function SpriteRow({ asset, fresh, noted }) {
  const [ref, near] = useInList()

  return jsx('div', {
    className: 'cs-b-pm-set',
    ref,
    children: near ? jsx(SpriteSet, { asset, fresh, noted }) : jsxs('b', { children: [asset.name, ...artMarks({ fresh, noted })] })
  })
}
