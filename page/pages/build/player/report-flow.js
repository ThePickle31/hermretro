import { host } from '#sdk'
import { injectBuildDraft } from '#pages/build/chat/store.js'
import { attachToBuild } from '#pages/build/composer/composer.js'
import { saveCapture } from '#app/player/capture.js'

async function attachFrame({ game, stored, image, text, canUseBackend }) {
  if (!stored || !canUseBackend()) {
    return
  }

  const { path, failure } = await saveCapture(game, image)

  if (!canUseBackend()) return
  if (path) {
    attachToBuild(stored, [{ key: path, path, name: 'this frame' }], text)
  } else {
    injectBuildDraft(stored, text)
    host.notify({ kind: 'warning', message: `The screenshot was not saved: ${failure}` })
  }
}

export async function reportCheck({ bridge, game, stored, playtest, item, canUseBackend }) {
  if (!canUseBackend()) return
  playtest.report(item.key, item.text)
  await attachFrame({ game, stored, canUseBackend, image: await bridge.snap(), text: `When I tried \u201c${item.text}\u201d, ` })
}

export async function askAboutMoment({ bridge, game, stored, canUseBackend }) {
  if (!canUseBackend()) return
  await attachFrame({ game, stored, canUseBackend, image: await bridge.snap(), text: `About what ${game.title} shows here: ` })
}
