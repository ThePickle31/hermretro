import { jsx } from '#sdk'
import { RESET_CSS } from './reset.css.js'
import { ResetDialog } from './reset-dialog.js'

const RUN_PHASES = ['failed', 'running', 'done']

export function ResetRun({ reset }) {
  return RUN_PHASES.includes(reset.phase) && [jsx('style', { children: RESET_CSS }, 'style'), jsx(ResetDialog, { reset }, 'dialog')]
}
