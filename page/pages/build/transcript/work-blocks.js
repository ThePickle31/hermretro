// A chat's work as the Build chat draws it, without the turn around it: replies, and its steps in runs. A helper's
// own chat beside the Build chat, and a benchmark run's chat, are drawn with it.
import { jsx } from '#sdk'
import { AgentText } from './reply.js'
import { StepRow } from './step-row.js'
import { HIDDEN_STEPS, shortTool } from './step-words.js'

const NO_ASSETS = []
const NO_PATHS = []

/** The blocks of `items` (`historyItems`): a reply each, and the steps between two replies as one run. `root` is the
 *  game folder a reply's pictures are read from, null for none. */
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
