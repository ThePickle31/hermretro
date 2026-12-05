// The project folder a conversation works in.
import { shortTool } from './step-words.js'

// The steps that make or choose the conversation's project.
const PROJECT_STEPS = new Set(['project_create', 'project_create_blank', 'project_select'])

/** The game's folder, or the one the conversation's first project step made or chose (not another step's, such
 *  as the toolchain check's runtime folder). */
export function rootOf(game, items) {
  if (game?.projectRoot) {
    return game.projectRoot
  }

  for (const item of items) {
    for (const tool of item.kind === 'tools' ? item.tools : []) {
      if (PROJECT_STEPS.has(shortTool(tool.name)) && tool.info?.projectRoot) {
        return tool.info.projectRoot
      }
    }
  }

  return null
}
