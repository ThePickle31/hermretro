import { useHermesSetting } from '#app/options/hermes-setting.js'

function useLabsRows({ studio }) {
  const forced = name => Boolean(studio.status?.env_flags?.includes(name))

  return {
    rows: [
      useHermesSetting({ studio, setting: 'flag_benchmark', label: 'Benchmark page', forcedOn: forced('benchmark') }),
      useHermesSetting({ studio, setting: 'flag_custom_games', label: 'Custom games', forcedOn: forced('custom_games') })
    ]
  }
}

export const LABS_TAB = { id: 'labs', label: 'Labs', useRows: useLabsRows }
