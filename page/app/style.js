import { jsx, useLayoutEffect } from '#sdk'
import { BACKGROUNDS } from '#backgrounds/index.js'
import { BASE_CSS } from '#shared/styles/base.css.js'
import { RESPONSIVE_CSS } from '#shared/styles/responsive.css.js'
import { WORKING_CSS } from '#shared/ui/working.css.js'
import { OPTIONS_CSS } from './options/menu/options.css.js'
import { SHELL_CSS } from './shell.css.js'
import { UPDATE_CSS } from './update/update.css.js'

let stylesheet = ''
const mountedStyles = new WeakMap()
const STYLE_ID = 'hermretro-page-style'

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
  useLayoutEffect(() => {
    const doc = typeof document !== 'undefined' ? document : null

    if (!doc?.head) {
      return undefined
    }

    let entry = mountedStyles.get(doc)

    if (!entry) {
      let node = doc.getElementById(STYLE_ID)

      if (!node) {
        node = doc.createElement('style')
        node.id = STYLE_ID
        doc.head.appendChild(node)
      }

      entry = { count: 0, node }
      mountedStyles.set(doc, entry)
    }

    if (entry.node.textContent !== stylesheet) {
      entry.node.textContent = stylesheet
    }

    entry.count += 1

    return () => {
      entry.count -= 1

      if (entry.count <= 0) {
        entry.node.remove()
        mountedStyles.delete(doc)
      }
    }
  }, [])

  if (typeof document === 'undefined' || !document.head) {
    return jsx('style', { children: stylesheet })
  }

  return null
}
