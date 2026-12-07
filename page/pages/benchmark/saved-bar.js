// The bar under a box of the Benchmark page: the things saved by name to start from (prompts, lineups), saving
// what the box holds as one of them, and deleting the chosen one.
import { Button, jsx, jsxs, useState } from '#sdk'

// The backend's own limit (backend/benchmark/store.py): the field stops at it, so a save is not refused for size.
export const SAVED_NAME_MAX_CHARACTERS = 80

/** `what` is the thing in lower case ("prompt"); `items` are `{ id, name }`; `chosen` the item the box started from,
 *  or null; `savable` whether the box holds something to save; `changed` whether it differs from `chosen`. `onSave(name, id)`
 *  (`id` null for a new one under a typed name, else the chosen one's) resolves to whether it was kept; `off` turns the whole bar off. */
export function SavedBar({ what, items, chosen, savable, changed, busy, off = false, problem = null, onChoose, onSave, onDelete, children }) {
  const [naming, setNaming] = useState(null) // the name being typed for a new one, else null
  const title = `${what[0].toUpperCase()}${what.slice(1)}`
  // Bound to what the owner started: a typed name always makes a new one, Save changes replaces the chosen one.
  const save = async (name, id) => {
    if (await onSave(name, id)) {
      setNaming(null)
    }
  }

  const actions = naming === null
    ? [
        chosen ? jsx(Button, { disabled: busy || off, onClick: onDelete, size: 'sm', variant: 'ghost', children: 'Delete' }, 'delete') : null,
        jsx(Button, {
          disabled: busy || off || !savable || (chosen !== null && !changed),
          onClick: () => (chosen ? void save(chosen.name, chosen.id) : setNaming('')),
          size: 'sm',
          variant: 'outline',
          children: chosen ? 'Save changes' : `Save ${what}`
        }, 'save')
      ]
    : [
        jsx('input', {
          'aria-label': `${title} name`,
          autoFocus: true,
          maxLength: SAVED_NAME_MAX_CHARACTERS,
          onChange: event => setNaming(event.target.value),
          onKeyDown: event => {
            if (event.key === 'Enter' && naming.trim() && !busy && !off) {
              void save(naming, null)
            } else if (event.key === 'Escape') {
              setNaming(null)
            }
          },
          placeholder: `${title} name`,
          value: naming
        }, 'name'),
        jsx(Button, { onClick: () => setNaming(null), size: 'sm', variant: 'ghost', children: 'Cancel' }, 'cancel'),
        jsx(Button, { disabled: busy || off || !naming.trim(), onClick: () => void save(naming, null), size: 'sm', children: 'Save' }, 'save')
      ]
  const grow = jsx('span', { className: 'cs-bm-grow' }, 'grow')

  return jsxs('div', {
    className: 'cs-bm-bar',
    children: [
      jsxs('select', {
        'aria-label': `Saved ${what}`,
        disabled: busy || off,
        onChange: event => {
          setNaming(null)
          onChoose(event.target.value || null)
        },
        value: chosen?.id ?? '',
        children: [
          jsx('option', { value: '', children: `Unsaved ${what}` }, 'none'),
          ...items.map(item => jsx('option', { value: item.id, children: item.name }, item.id))
        ]
      }, 'select'),
      ...(children ? [...actions, grow, children] : [grow, ...actions]),
      problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: problem }, 'problem') : null
    ]
  })
}
