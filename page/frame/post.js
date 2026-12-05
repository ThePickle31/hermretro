// The frame's one way out: a message to the Studio page that embeds it.

/** Post to the parent page; the frame may be detached while it unloads, so failures are ignored. */
export function post(message) {
  try {
    parent.postMessage(message, '*')
  } catch {
    // the page is gone
  }
}

/** `text` with the token that opens this frame struck out. The token is the first segment of the frame's own
 *  address, which a stack names: it goes nowhere but the frame's own requests. */
export function withoutToken(text, pathname = location.pathname) {
  const token = pathname.split('/')[1]

  return token ? text.replaceAll(token, '…') : text
}
