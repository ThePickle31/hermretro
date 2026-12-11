import { useHermesSetting } from '#app/options/hermes-setting.js'

function useLabsRows({ studio }) {
  const forcedOn = Boolean(studio.status?.env_flags?.includes('benchmark'))

  return { rows: [useHermesSetting({ studio, setting: 'flag_benchmark', label: 'Benchmark page', forcedOn })] }
}

export const LABS_TAB = { id: 'labs', label: 'Labs', useRows: useLabsRows }
