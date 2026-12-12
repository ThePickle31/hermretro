import { jsx, jsxs } from '#sdk'
import { CartridgeButton } from '#app/games/cartridge.js'
import { STAGE_NAMES } from './plan-view.js'

const LETTERS = 'ABCDEFGHIJKL'

function Picture({ stage, option }) {
  return stage === 'cover'
    ? jsx(CartridgeButton, { disabled: true, image: { cover: option.image, thumb: option.image }, label: option.name, title: option.name })
    : jsx('img', { alt: option.name, src: option.image })
}

export function OptionsCard({ stage, options, pick, onPick }) {
  const picking = Boolean(onPick)

  return jsxs('div', {
    className: 'cs-b-pm-card',
    children: [
      jsx('span', { className: 'cs-b-pm-eyebrow', children: STAGE_NAMES[stage] }),
      jsx('div', {
        className: `cs-b-pm-shots n${Math.min(options.length, 3)}`,
        children: options.map((option, index) =>
          jsxs(picking ? 'button' : 'div', {
            'aria-pressed': picking ? pick === index : undefined,
            className: `cs-b-pm-shot${picking && pick === index ? ' pick' : ''}`,
            onClick: picking ? () => onPick(index) : undefined,
            type: picking ? 'button' : undefined,
            children: [
              jsx(Picture, { option, stage }),
              jsxs('b', { children: [picking ? jsx('span', { className: 'cs-b-pm-letter', children: LETTERS[index] }) : null, option.name] }),
              option.note ? jsx('span', { children: option.note }) : null
            ]
          }, index)
        )
      })
    ]
  })
}
