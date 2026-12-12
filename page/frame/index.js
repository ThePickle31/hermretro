// Runs first in the player frame, before GB Studio's player and the engine's modules: backend/player/frame.py inlines
// it at the top of <head> and fills the two placeholders below.
import { installAnnotateHost } from './annotate-host.js'
import { listenForCommands } from './commands.js'
import { watchState } from './engine.js'
import { installPlaybackHold } from './playback.js'
import { forwardLogs, installFetch, installStorage } from './sandbox.js'
import { batterySave } from './saves.js'
import { installStyles, setView } from './view.js'

const params = new URLSearchParams(location.search)
const data = document.currentScript.dataset
const hold = installPlaybackHold()
const saves = batterySave(data, hold)

forwardLogs()
installStorage(params, '__DEFAULT_COLOR__', '__COLOR_KEY__', saves)
installFetch()
setView(params.get('view') || 'full')
installStyles()
// A guest's frame (a game that is not in the library: backend/player/guests.py marks this script) registers no
// annotation host, so the player offers nothing that asks Hermes about the game.
const setBindings = listenForCommands('guest' in data ? null : installAnnotateHost(), saves, hold)
watchState(setBindings)
