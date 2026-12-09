/** Attachments are told apart by `key` (several marks share one frame), else by path. */
export const attachmentKey = item => item.key ?? item.path

export function mergeAttachments(current, more) {
  const known = new Set(current.map(attachmentKey))

  return [...current, ...more.filter(item => !known.has(attachmentKey(item)))]
}

export const attachmentLine = item => item.detail ?? `About ${item.path}:`
