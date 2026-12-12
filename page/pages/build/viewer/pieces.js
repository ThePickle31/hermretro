const SECTIONS = [
  ['sprite', 'Sprites'],
  ['background', 'Backgrounds'],
  ['ui', 'Interface']
]
const DIRECTIONS = ['Right', 'Left', 'Up', 'Down']
const DIRECTION = /^(.*?)\s*\b(right|left|up|down)$/i

export const projectPiece = asset => ({ key: asset.path, path: asset.path, version: `list:${asset.modifiedAt}`, name: asset.name, kind: asset.kind })

export function pieceSections(opened, project) {
  const pieces = (project || []).filter(asset => SECTIONS.some(([kind]) => kind === asset.kind)).map(projectPiece)
  const turn = new Map()

  for (const asset of opened) {
    if (!pieces.some(piece => piece.path === asset.path)) {
      turn.set(asset.path, { key: `turn:${asset.path}`, path: asset.path, version: asset.version })
    }
  }

  return [['This turn', [...turn.values()]], ...SECTIONS.map(([kind, name]) => [name, pieces.filter(piece => piece.kind === kind)])].filter(([, list]) => list.length)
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

export const stateDirections = states => DIRECTIONS.filter(direction => states.some(state => state.byDirection[direction]))

export const stateAnimation = (state, direction) => state?.byDirection[direction] ?? Object.values(state?.byDirection ?? {})[0] ?? null

export function livelyState(states) {
  const moving = state => Object.values(state.byDirection).some(animation => animation.frames.length > 1)
  const walking = states.findIndex(state => /walk|run|moving/i.test(state.name) && moving(state))

  return walking === -1 ? Math.max(0, states.findIndex(moving)) : walking
}

export const sectionName = kind => SECTIONS.find(([entry]) => entry === kind)?.[1] ?? null
