import { jsx } from '#sdk'
import { AgentText, deriveTurns, turnParts, Worked } from '#pages/build/index.js'

const NO_PATHS = []

const said = (items, key) => items.map((item, index) => jsx(AgentText, { featuredPaths: NO_PATHS, item, onOpenAsset: null, root: null }, `${key}${index}`))

export function SimpleChat({ items, running }) {
  const turns = deriveTurns(items)

  return turns.flatMap((turn, index) => {
    const parts = turnParts(turn, null)
    const live = running && index === turns.length - 1

    return [
      ...said(parts.intro, `i${turn.key}`),
      parts.entries.length || live
        ? jsx(Worked, { endedAt: parts.end?.at ?? null, live, onOpenAsset: null, parts, root: null, startedAt: turn.user?.at ?? parts.end?.startedAt ?? null, status: parts.end?.status ?? null }, `w${turn.key}`)
        : null,
      ...said(parts.outro, `o${turn.key}`)
    ]
  })
}
