import { jsx, useEffect, useRef } from '#sdk'
import { OptionsDialog } from '#app/options/menu/options-dialog.js'
import { actionRow, choiceRow } from '#app/options/rows.js'
import { RESET_CHOICES, typedReset } from '#app/reset/reset-dialog.js'

const OPEN_PHASES = ['loading', 'choose', 'confirm']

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

function useResetRows({ studio, back }) {
  const { reset } = studio
  const latest = useRef(reset)
  const shown = useRef(false)

  latest.current = reset

  useEffect(() => {
    if (reset.phase === 'closed') reset.open()

    return () => OPEN_PHASES.includes(latest.current.phase) && latest.current.close()
  }, [])

  useEffect(() => {
    if (reset.phase !== 'closed') shown.current = true
    else if (shown.current) back()
  }, [reset.phase])

  return {
    rows: [
      ...reset.offered.map(({ id, label }) =>
        choiceRow({
          id,
          label,
          note: reset.forced[id] ?? reset.notes[id],
          choices: RESET_CHOICES,
          current: reset.choices[id],
          choose: value => reset.choose(id, value),
          locked: Boolean(reset.forced[id])
        })
      ),
      actionRow({ id: 'all', label: 'Delete everything', tone: 'danger', gap: true, run: reset.deleteAll }),
      actionRow({ id: 'reset', label: 'Reset', tone: 'danger', run: reset.phase === 'choose' ? reset.confirm : null })
    ],
    dialog: reset.phase === 'confirm' && jsx(TypeReset, { reset })
  }
}

export const RESET_SCREEN = { title: 'Reset', useRows: useResetRows }
