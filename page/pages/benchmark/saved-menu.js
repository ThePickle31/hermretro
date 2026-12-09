// The things saved by name to start from (prompts, lineups), behind the name of the chosen one: choosing one, saving
// what the box holds as one of them, and deleting the chosen one.
import { Button, Codicon, jsx, jsxs, useEffect, useState } from '#sdk'
import { MenuChoice } from './menu-choice.js'
import { menuKeys, usePop } from './pop.js'

// The backend's own limit (backend/benchmark/store.py): the field stops at it, so a save is not refused for size.
export const SAVED_NAME_MAX_CHARACTERS = 80

/** `what` is the thing in lower case ("prompt"); `items` are `{ id, name }`; `chosen` the item the box started from,
 *  or null; `savable` whether the box holds something to save; `changed` whether it differs from `chosen`. `onSave(name, id)`
 *  (`id` null for a new one under a typed name, else the chosen one's) and `onDelete()` resolve to whether the store kept
 *  the change; `problem` is its refusal, said in the menu that asked until it closes (`onClosed`); `off` turns the whole menu off. */
export function SavedMenu({ what, items, chosen, savable, changed, busy, problem, off = false, onChoose, onSave, onDelete, onClosed }) {
  const pop = usePop()
  const [naming, setNaming] = useState(null) // the name being typed for a new one, else null
  const title = `${what[0].toUpperCase()}${what.slice(1)}`
  const unsaved = `Unsaved ${what}`
  const stopped = busy || off

  useEffect(() => {
    if (!pop.open) {
      setNaming(null)
      onClosed()
    }
  }, [pop.open])

  // Bound to what the owner started: a typed name always makes a new one, Save changes replaces the chosen one.
  const answered = async change => {
    const stillOpen = pop.opening()
    const kept = await change

    if (!stillOpen()) {
      onClosed()
    } else if (kept) {
      pop.close()
    }
  }
  const save = (name, id) => void answered(onSave(name, id))
  const choose = id => {
    pop.close()
    onChoose(id)
  }
  const action = (label, disabled, onClick) => jsxs('button', { disabled, onClick, role: 'menuitem', type: 'button', children: [jsx('span', { className: 'cs-bm-tick' }, 'tick'), label] }, label)

  const actions = naming === null
    ? [
        chosen ? action('Save changes', stopped || !savable || !changed, () => save(chosen.name, chosen.id)) : null,
        action('Save as new', stopped || !savable, () => setNaming('')),
        chosen ? action('Delete', stopped, () => void answered(onDelete())) : null
      ]
    : jsxs('div', {
        className: 'cs-bm-naming',
        children: [
          jsx('input', {
            'aria-label': `${title} name`,
            autoFocus: true,
            maxLength: SAVED_NAME_MAX_CHARACTERS,
            onChange: event => setNaming(event.target.value),
            onKeyDown: event => {
              if (event.key === 'Enter' && naming.trim() && !stopped) {
                save(naming, null)
              }
            },
            placeholder: `${title} name`,
            value: naming
          }),
          jsx(Button, { disabled: stopped || !naming.trim(), onClick: () => save(naming, null), size: 'sm', children: 'Save' })
        ]
      }, 'naming')

  return jsxs('span', {
    className: 'cs-bm-pop',
    ref: pop.root,
    children: [
      jsxs('button', {
        'aria-expanded': pop.open,
        'aria-haspopup': 'menu',
        'aria-label': `Saved ${what}: ${chosen?.name ?? unsaved}`,
        className: 'cs-bm-name',
        disabled: off,
        onClick: pop.toggle,
        type: 'button',
        children: [jsx('span', { children: chosen?.name ?? unsaved }), jsx(Codicon, { name: 'chevron-down', size: 12 })]
      }),
      pop.open
        ? jsxs('div', {
            className: 'cs-bm-menu',
            onKeyDown: menuKeys,
            role: 'menu',
            children: [
              jsxs('div', {
                className: 'cs-bm-choices',
                children: [
                  ...items.map(item => jsx(MenuChoice, { disabled: stopped, on: item.id === chosen?.id, onClick: () => choose(item.id), children: item.name }, item.id)),
                  jsx(MenuChoice, { disabled: stopped, on: !chosen, onClick: () => choose(null), children: unsaved }, 'none')
                ]
              }, 'choices'),
              jsx('hr', {}, 'rule'),
              actions,
              problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: problem }, 'problem') : null
            ]
          })
        : null
    ]
  })
}
