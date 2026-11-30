// Helpers in words: their status, the one line under a helper's title, its output lines and how long it ran.
import { baseName } from '#app/paths.js'
import { spanWords } from '#shared/ui/time.js'
import { stepWords } from '#pages/build/transcript/step-words.js'

export const HELPER_WORDS = { working: 'Working', done: 'Finished', failed: 'Failed', stopped: 'Stopped' }

/** A tool a helper used, in the Build chat's step words, with what it was about when the words do not say. */
function toolLine({ name, text }, running) {
  const words = stepWords({ name, args: { path: text, image_url: text, name: text }, state: running ? 'running' : 'done' })[running ? 0 : 1]

  return text && !words.includes(baseName(text)) ? `${words} · ${text}` : words
}

/** The line under a helper's title: what it is doing while it works, its result once it is done. */
export function helperLine(helper) {
  if (helper.status !== 'working') {
    return helper.summary ?? ''
  }

  const activity = helper.activity

  return activity?.name ? toolLine(activity, !activity.done) : (activity?.text ?? '')
}

/** Its latest output, oldest first (the newest is running while it works and has not moved on). */
export function helperTail(helper) {
  const running = helper.status === 'working' && Boolean(helper.activity?.name) && !helper.activity.done

  return helper.tail.map((entry, index) => toolLine(entry, running && index === helper.tail.length - 1))
}

/** How long it has run (ms), or null when that is not known. */
export function helperElapsed(helper, now) {
  if (typeof helper.duration === 'number') {
    return helper.duration * 1000
  }

  if (!helper.startedAt) {
    return null
  }

  return helper.endedAt ? helper.endedAt - helper.startedAt : helper.status === 'working' ? now - helper.startedAt : null
}

/** A group's time: from its first helper's start to its last one's end (or now). */
export function groupElapsed(helpers, now) {
  const starts = helpers.map(helper => helper.startedAt).filter(Boolean)
  const spans = helpers.map(helper => helperElapsed(helper, now)).filter(span => span != null)

  if (!starts.length) {
    return spans.length ? Math.max(...spans) : null
  }

  const first = Math.min(...starts)
  const ends = helpers.map(helper => (helper.startedAt && helperElapsed(helper, now) != null ? helper.startedAt + helperElapsed(helper, now) : null)).filter(Boolean)

  return ends.length ? Math.max(...ends) - first : null
}

export const elapsedWords = ms => (ms == null ? '' : spanWords(ms))
