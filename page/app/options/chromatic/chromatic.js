import { useHermesSetting } from '#app/options/hermes-setting.js'
import { screenRow } from '#app/options/rows.js'
import { SETUP_SCREEN } from './setup-screen.js'

function useChromaticRows({ studio }) {
  const steps = studio.steps.filter(step => step.hardware)
  const done = steps.filter(step => step.complete).length

  return {
    rows: [
      useHermesSetting({ studio, setting: 'hardware_enabled', label: 'Hardware tools' }),
      screenRow({ id: 'setup', label: 'Set up my Chromatic', value: `${done} of ${steps.length}`, tone: done === steps.length ? 'good' : 'warn', screen: SETUP_SCREEN })
    ]
  }
}

export const CHROMATIC_TAB = { id: 'chromatic', label: 'Chromatic', useRows: useChromaticRows }
