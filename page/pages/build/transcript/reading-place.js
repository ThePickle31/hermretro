// Where the reader is in the conversation's scroller, and what a conversation shows the moment it opens.

// The parts of a turn a reader's place is kept by.
const TURN_PARTS = '.cs-b-user, .cs-b-her > *, .cs-b-bc > *'

/** What the user is reading in `element` and how far it is from the top of the view: the first part of the turn
 *  there (a message, the steps line, a part of its result) that starts in the view, so that what loads above it, in
 *  its own turn too, moves it; else the part that fills the view from above its top, else the turn. Never something
 *  under the view: what moves that is not what the user reads. Null when no turn is in the view. */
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

// Stored conversation → the turn its reader left it at and how far that turn's top was from the top of the view.
const places = new Map()

/** Note where the reader is in `stored`: nothing while they follow its end. */
export function keepPlace(stored, element, following) {
  const { top } = element.getBoundingClientRect()
  const turn = following ? null : [...element.querySelectorAll('[data-turn]')].find(node => node.getBoundingClientRect().bottom > top)

  if (stored && turn) {
    places.set(stored, { turn: turn.dataset.turn, offset: turn.getBoundingClientRect().top - top })
  } else {
    places.delete(stored)
  }
}

/** How many of `turns` to draw so the turn the reader left `stored` at is among them (at least `page`), or null
 *  when they left it at its end or that turn is gone. */
export function placeLimit(stored, turns, page) {
  const index = turns.findIndex(turn => turn.key === places.get(stored)?.turn)

  return index === -1 ? null : Math.max(page, turns.length - index)
}

/** Scroll `element` so the turn the reader left `stored` at is where it was in the view. */
export function returnToPlace(stored, element) {
  const place = places.get(stored)
  const turn = place && [...element.querySelectorAll('[data-turn]')].find(node => node.dataset.turn === place.turn)

  if (turn) {
    element.scrollTop += turn.getBoundingClientRect().top - element.getBoundingClientRect().top - place.offset
  }
}

/** Whether `items` is one message sent from this page a moment ago: the send that brought an empty conversation's
 *  transcript on screen, whose message comes in like any other that arrives. */
export function firstSend(items, now = Date.now()) {
  return items?.length === 1 && Boolean(items[0].submission) && now - items[0].at < 1_000
}

/** End the entry animation of everything already in `element`, so a conversation that opens is simply there. */
export function settleEntries(element) {
  for (const animation of element?.getAnimations?.({ subtree: true }) ?? []) {
    if (animation.animationName === 'cs-b-in') {
      animation.finish()
    }
  }
}
