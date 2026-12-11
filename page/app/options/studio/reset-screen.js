import { jsx, jsxs, useEffect } from '#sdk'
import { OptionsDialog } from '#app/options/menu/options-dialog.js'
import { actionRow, choiceRow } from '#app/options/rows.js'
import { RESET_CSS } from '#app/reset/reset.css.js'
import { RESET_CHOICES, ResetDialog, typedReset } from '#app/reset/reset-dialog.js'
import { useReset } from '#app/reset/use-reset.js'

const RUN_PHASES = ['failed', 'running', 'done']

function TypeReset({ reset }) {
  const go = () => typedReset(reset) && reset.run()

  return jsx(OptionsDialog, {
    title: 'Type reset',
    onCancel: reset.back,
    onSubmit: go,
    actions: [
      { label: 'Cancel', run: reset.back },
      { label: 'Reset', danger: true, disabled: !typedReset(reset), run: go }
    ],
    children: jsx('input', { 'aria-label': 'Type reset', autoComplete: 'off', onChange: event => reset.type(event.target.value), spellCheck: false, value: reset.typed })
  })
}

function RunDialog({ reset, back }) {
  const close = () => {
    reset.close()
    back()
  }

  return jsxs('div', { children: [jsx('style', { children: RESET_CSS }), jsx(ResetDialog, { reset: { ...reset, close } })] })
}

function dialogFor(reset, back) {
  if (reset.phase === 'confirm') return jsx(TypeReset, { reset })

  return RUN_PHASES.includes(reset.phase) && jsx(RunDialog, { back, reset })
}

function useResetRows({ ctx, back }) {
  const reset = useReset(ctx)

  useEffect(() => {
    if (reset.phase === 'closed') reset.open()
  }, [])

  return {
    rows: [
      ...reset.offered.map(({ id, label }) =>
        choiceRow({ id, label, choices: RESET_CHOICES, current: reset.choices[id], choose: value => reset.choose(id, value), locked: Boolean(reset.forced[id]) })
      ),
      actionRow({ id: 'all', label: 'Delete everything', tone: 'danger', gap: true, run: reset.deleteAll }),
      actionRow({ id: 'reset', label: 'Reset', tone: 'danger', run: reset.phase === 'choose' ? reset.confirm : null })
    ],
    dialog: dialogFor(reset, back)
  }
}

export const RESET_SCREEN = { title: 'Reset', useRows: useResetRows }
