import { jsx } from '#sdk'
import { AgentText } from './reply.js'
import { StepRow } from './step-row.js'
import { HIDDEN_STEPS, shortTool } from './step-words.js'

const NO_ASSETS = []
const NO_PATHS = []

export function workBlocks(items, root) {
  const blocks = []
  let run = []
  // A run of steps ends at the next reply (thoughts between two steps do not split it).
  const endRun = () => {
    if (run.length) {
      blocks.push(jsx('div', { className: 'cs-b-hp-steps', children: run.map(tool => jsx(StepRow, { assets: NO_ASSETS, tool }, tool.id)) }, `s${blocks.length}`))
      run = []
    }
  }

  for (const item of items) {
    if (item.kind === 'assistant') {
      endRun()
      blocks.push(jsx(AgentText, { featuredPaths: NO_PATHS, item, onOpenAsset: null, root }, `a${blocks.length}`))
    } else if (item.kind === 'tools') {
      run.push(...item.tools.filter(tool => !HIDDEN_STEPS.has(shortTool(tool.name))))
    }
  }

  endRun()

  return blocks
}
