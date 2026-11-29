// The Downloaded heading's link field: paste a game's link and read what it holds (game_inspect). Reading clones the
// game (up to minutes on a slow link), so the request waits up to 11 minutes, and only the answer to the latest
// press of Read, for the link still in the field, is kept; it shows only while the field holds that link.
import { Button, jsx, jsxs, useRef, useState } from '#sdk'
import { callStudioOnly, studioError } from '#app/backend.js'
import { RPC_GAME_INSPECT } from '#app/rpc.js'

const READ_TIMEOUT_MS = 660_000

/** The field, Read, and what was read: `review` is `{ link, answer }` or `{ link, error }`, or null (also while the
 *  field holds another link); `reading` the link being read now, or null. */
export function useLinkReview() {
  const [link, setLink] = useState('')
  const [reading, setReading] = useState(null)
  const [review, setReview] = useState(null)
  const current = useRef('')
  const presses = useRef(0)

  const change = value => {
    current.current = value
    setLink(value)
  }

  const read = async () => {
    const asked = current.current.trim()

    if (!asked) {
      return
    }

    const press = ++presses.current
    let found

    setReading(asked)

    try {
      found = { link: asked, answer: await callStudioOnly(RPC_GAME_INSPECT, { link: asked }, READ_TIMEOUT_MS) }
    } catch (error) {
      found = { link: asked, error: studioError(error, 'read game links') }
    }

    if (press !== presses.current) {
      return // Read was pressed again: that answer is the one kept
    }

    setReading(null)

    if (current.current.trim() === asked) {
      setReview(found)
    }
  }

  const shown = review?.link === link.trim() ? review : null

  return { link, change, reading, read, review: shown, close: () => setReview(null) }
}

export function LinkBox({ review }) {
  const busy = review.reading !== null && review.reading === review.link.trim()

  return jsxs('div', {
    className: 'cs-dl-link',
    children: [
      jsx('input', {
        'aria-label': 'Game link',
        onChange: event => review.change(event.target.value),
        onKeyDown: event => {
          if (event.key === 'Enter') {
            event.preventDefault()

            if (!busy) {
              void review.read()
            }
          }
        },
        placeholder: 'Game link',
        spellCheck: false,
        value: review.link
      }),
      jsx(Button, {
        disabled: busy || !review.link.trim(),
        onClick: () => void review.read(),
        size: 'sm',
        variant: 'outline',
        children: busy ? 'Reading…' : 'Read'
      })
    ]
  })
}
