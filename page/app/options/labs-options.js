import { usePluginSetting } from './plugin-setting.js'

export function useLabsOptions({ studio }) {
  const { status } = studio
  const forcedOn = Boolean(status?.env_flags?.includes('benchmark'))

  return { rows: [usePluginSetting({ status, setting: 'flag_benchmark', label: 'Benchmark page', forcedOn })] }
}
