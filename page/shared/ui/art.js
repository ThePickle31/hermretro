// Artwork drawn as a mask in the accent colour: the Hermes bust.
import { jsx } from '#sdk'

/** The Hermes bust on empty pages and in onboarding. The image itself is a CSS variable on the page. */
export function Art() {
  return jsx('div', { 'aria-hidden': true, className: 'cs-art' })
}

