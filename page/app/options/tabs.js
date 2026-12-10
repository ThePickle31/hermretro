import { useLookOptions } from './look-options.js'
import { usePlayerOptions } from './player-options.js'

export const OPTION_TABS = [
  { id: 'player', label: 'Player', useOptions: usePlayerOptions },
  { id: 'look', label: 'Look', useOptions: useLookOptions }
]
