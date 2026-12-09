const TURN_PARTS = '.cs-b-user, .cs-b-her > *, .cs-b-bc > *'
// How much of a turn stays in view when a place kept in it is further down than the turn now reaches.
const TURN_FOOT = 64

/** The first part of the turn that starts in the view, so that what loads above it, in its own turn too, moves it.
 *  Never something under the view: what moves that is not what the user reads. */
export function readingPlace(element) {
  const { top, bottom } = element.getBoundingClientRect()
  const turns = [...element.querySelectorAll('[data-turn]')]
  const at = turns.findIndex(turn => turn.getBoundingClientRect().bottom > top)
  const parts = turns.slice(Math.max(at, 0), at + 2).flatMap(turn => [...turn.querySelectorAll(TURN_PARTS)])
  const boxes = parts.map(part => part.getBoundingClientRect())
  const starts = boxes.findIndex(box => box.top >= top && box.top < bottom)
  const across = boxes.findLastIndex(box => box.top < top && box.bottom > top)
  const node = at === -1 ? null : (parts[starts] ?? parts[across] ?? turns[at])

  return node ? { node, offset: node.getBoundingClientRect().top - top } : null
}

// Stored conversation → where its reader left it: the turn at the top of the view, and how far into that turn the
// view began (negative when the turn began inside the view). A turn's parts come and go, so the place is the turn's.
const places = new Map()

/** Nothing while they follow its end. */
export function keepPlace(stored, element, following) {
  const { top } = element.getBoundingClientRect()
  const turn = following ? null : [...element.querySelectorAll('[data-turn]')].find(node => node.getBoundingClientRect().bottom > top)

  if (stored && turn) {
    places.set(stored, { turn: turn.dataset.turn, into: top - turn.getBoundingClientRect().top })
  } else {
    places.delete(stored)
  }
}

export function placeLimit(stored, turns, page) {
  const index = turns.findIndex(turn => turn.key === places.get(stored)?.turn)

  return index === -1 ? null : Math.max(page, turns.length - index)
}

export function returnToPlace(stored, element) {
  const place = places.get(stored)
  const turn = place && [...element.querySelectorAll('[data-turn]')].find(node => node.dataset.turn === place.turn)

  if (turn) {
    const box = turn.getBoundingClientRect()

    element.scrollTop += box.top - element.getBoundingClientRect().top + Math.min(place.into, Math.max(0, box.bottom - box.top - TURN_FOOT))
  }
}

/** Whether `items` is one message sent from this page a moment ago: the send that brought an empty conversation's
 *  transcript on screen, whose message comes in like any other that arrives. */
export function firstSend(items, now = Date.now()) {
  return items?.length === 1 && Boolean(items[0].submission) && now - items[0].at < 1_000
}

export function settleEntries(element) {
  for (const animation of element?.getAnimations?.({ subtree: true }) ?? []) {
    if (animation.animationName === 'cs-b-in') {
      animation.finish()
    }
  }
}
