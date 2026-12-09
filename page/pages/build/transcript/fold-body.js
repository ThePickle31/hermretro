// A fold that closes in view: its body stays for the closing transition, then goes.
import { useState } from '#sdk'

// Whether transitions run here: motion is allowed, and the browser can say so.
const moves = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === false

export function useFoldBody(shown) {
  const [fold, setFold] = useState({ shown, moved: false, closing: false })

  if (fold.shown !== shown) {
    setFold({ shown, moved: true, closing: !shown && moves() })
  }

  return {
    drawn: shown || fold.closing,
    moved: fold.moved,
    onTransitionEnd: event => {
      if (event.target === event.currentTarget) {
        setFold(current => ({ ...current, closing: false }))
      }
    }
  }
}
