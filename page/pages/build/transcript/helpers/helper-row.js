// One helper: its face, title, what it is doing (or its result), its status and time. Hovering shows its card,
// a click opens its own chat beside the Build chat.
import { Codicon, jsx, jsxs, useState } from '#sdk'
import { HelperAvatar } from './helper-avatar.js'
import { HelperCard } from './helper-card.js'
import { elapsedWords, HELPER_WORDS, helperElapsed, helperLine } from './helper-words.js'

/** `title`, `line` and `time` stand in for the helper's own (the completion's row); `card: false` shows no card. */
export function HelperRow({ helper, now, selected = false, onOpen = null, card = true, title = helper.title, line = helperLine(helper), time = null }) {
  const [hover, setHover] = useState(false)
  const word = HELPER_WORDS[helper.status]

  return jsxs('div', {
    className: 'cs-b-hp-item',
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    children: [
      jsxs('button', {
        'aria-pressed': selected,
        className: 'cs-b-hp-row',
        onBlur: () => setHover(false),
        disabled: !onOpen,
        onClick: onOpen ?? undefined,
        onFocus: () => setHover(true),
        type: 'button',
        children: [
          jsx(HelperAvatar, { model: helper.model, status: helper.status }),
          jsxs('span', {
            className: 'cs-b-hp-main',
            children: [
              jsx('span', { className: 'cs-b-hp-title', children: title }),
              line ? jsx('span', { className: 'cs-b-hp-line', children: line }) : null
            ]
          }),
          word ? jsx('span', { className: 'cs-b-hp-word', 'data-status': helper.status, children: word }) : null,
          jsx('span', { className: 'cs-b-hp-time', children: time ?? elapsedWords(helperElapsed(helper, now)) }),
          jsx('span', { className: 'cs-b-hp-chev', children: jsx(Codicon, { name: 'chevron-right', size: 12 }) })
        ]
      }),
      hover && card ? jsx(HelperCard, { helper, now }) : null
    ]
  })
}
