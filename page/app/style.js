import { jsx } from '#sdk'
import { BACKGROUNDS } from '#backgrounds/index.js'
import { BASE_CSS } from '#shared/styles/base.css.js'
import { RESPONSIVE_CSS } from '#shared/styles/responsive.css.js'
import { WORKING_CSS } from '#shared/ui/working.css.js'
import { OPTIONS_CSS } from './options/menu/options.css.js'
import { SHELL_CSS } from './shell.css.js'
import { UPDATE_CSS } from './update/update.css.js'

let stylesheet = ''

export function composeStyles(pages) {
  const chunks = page => [...(page.css ?? []), ...(page.tabs ?? []).flatMap(tab => tab.css ?? [])]

  return [
    BASE_CSS,
    SHELL_CSS,
    UPDATE_CSS,
    OPTIONS_CSS,
    WORKING_CSS,
    ...BACKGROUNDS.flatMap(background => background.css ?? []),
    ...pages.flatMap(chunks),
    RESPONSIVE_CSS
  ].join('')
}

export function installPageStyles(pages) {
  stylesheet = composeStyles(pages)
}

export function PageStyle() {
  return jsx('style', { children: stylesheet })
}
