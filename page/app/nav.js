import { Codicon, jsx, jsxs, Tip, useEffect, useRef } from '#sdk'
import { SettingsButton } from './options/menu/settings-button.js'
import { UpdateChip } from './update/chip.js'

export function StudioNav({ pages, nav, onGo, onRefresh, options, viaProfile = null, update = null }) {
  const page = options.open ? null : nav.page
  const strip = useRef(null)

  useEffect(() => {
    const tab = strip.current?.querySelector('[aria-current]')?.getBoundingClientRect()
    const shown = strip.current?.getBoundingClientRect()

    if (tab && tab.left < shown.left) strip.current.scrollLeft -= shown.left - tab.left
    else if (tab && tab.right > shown.right) strip.current.scrollLeft += tab.right - shown.right
  }, [page])

  return jsxs('header', {
    className: 'cs-top',
    children: [
      jsxs('div', {
        className: 'cs-top-start',
        children: [
          jsxs('button', {
            'aria-label': 'hermretro: Build',
            className: 'cs-brand',
            onClick: () => onGo('build'),
            type: 'button',
            children: ['herm', jsx('span', { children: 'retro' })]
          }),
          viaProfile
            ? jsx(Tip, {
                label: `Showing the "${viaProfile}" profile, where hermretro is switched on.`,
                children: jsxs('span', {
                  'aria-label': `Showing the "${viaProfile}" profile, where hermretro is switched on.`,
                  className: 'cs-top-profile',
                  children: [jsx(Codicon, { name: 'account', size: 12 }), viaProfile]
                })
              })
            : null
        ]
      }),
      jsx('nav', {
        'aria-label': 'Studio pages',
        className: 'cs-seg',
        ref: strip,
        children: pages.map(({ id, label, Badge }) =>
          jsxs(
            'button',
            {
              'aria-current': page === id ? 'page' : undefined,
              onClick: () => onGo(id),
              type: 'button',
              children: [label, Badge ? jsx(Badge, { nav }) : null]
            },
            id
          )
        )
      }),
      jsxs('div', {
        className: 'cs-top-end',
        children: [
          jsx('button', { type: 'button', className: 'cs-refresh', title: 'Check studio connection', onClick: onRefresh,
            children: jsxs('span', { children: [jsx(Codicon, { name: 'refresh', size: 14 }), jsx('span', { className: 'cs-sr', children: 'Check studio connection' })] }) }),
          update ? jsx(UpdateChip, { update }) : null,
          jsx(SettingsButton, { onToggle: options.toggle, open: options.open })
        ]
      })
    ]
  })
}
