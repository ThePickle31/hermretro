import { useGameOptions } from './game-options.js'
import { useLabsOptions } from './labs-options.js'
import { useLookOptions } from './look-options.js'
import { usePlayerOptions } from './player-options.js'

export const OPTION_TABS = [
  { id: 'game', label: 'Game', useOptions: useGameOptions },
  { id: 'player', label: 'Player', useOptions: usePlayerOptions },
  { id: 'look', label: 'Look', useOptions: useLookOptions },
  { id: 'labs', label: 'Labs', useOptions: useLabsOptions }
]
