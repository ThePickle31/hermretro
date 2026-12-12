const SECTIONS = [
  ['sprite', 'Sprites'],
  ['background', 'Backgrounds'],
  ['ui', 'Interface']
]
const DIRECTIONS = ['Right', 'Left', 'Up', 'Down']
const DIRECTION = /^(.*?)\s*\b(right|left|up|down)$/i

export const projectPiece = asset => ({ key: asset.path, path: asset.path, version: `list:${asset.modifiedAt}`, name: asset.name, kind: asset.kind })

export function pieceSections(opened, chosen, project) {
  const asked = new Map(opened.map(asset => [asset.path, asset.version])).set(chosen.path, chosen.version)
  const pieces = (project || [])
    .filter(asset => SECTIONS.some(([kind]) => kind === asset.kind))
    .map(asset => ({ ...projectPiece(asset), ...(asked.has(asset.path) ? { version: asked.get(asset.path) } : {}) }))
  const turn = [...asked].filter(([path]) => !pieces.some(piece => piece.path === path)).map(([path, version]) => ({ key: `turn:${path}`, path, version }))

  return [['This turn', turn], ...SECTIONS.map(([kind, name]) => [name, pieces.filter(piece => piece.kind === kind)])].filter(([, list]) => list.length)
}

export function spriteStates(animations) {
  const states = []

  for (const animation of animations) {
    const match = animation.name.match(DIRECTION)
    const name = match ? match[1] : animation.name
    const direction = match ? `${match[2][0].toUpperCase()}${match[2].slice(1).toLowerCase()}` : ''
    let state = states.find(entry => entry.name === name)

    if (!state) {
      state = { name, byDirection: {} }
      states.push(state)
    }

    state.byDirection[direction] = animation
  }

  return states
}

export const stateDirections = state => DIRECTIONS.filter(direction => state?.byDirection[direction])

export const stateAnimation = (state, direction) => state?.byDirection[direction] ?? Object.values(state?.byDirection ?? {})[0] ?? null

export function livelyState(states) {
  const moving = state => Object.values(state.byDirection).some(animation => animation.frames.length > 1)
  const walking = states.findIndex(state => /walk|run|moving/i.test(state.name) && moving(state))

  return walking === -1 ? Math.max(0, states.findIndex(moving)) : walking
}

export const sectionName = kind => SECTIONS.find(([entry]) => entry === kind)?.[1] ?? null
