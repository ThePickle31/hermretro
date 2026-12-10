import { usePluginSetting } from './plugin-setting.js'

export function useLabsOptions({ studio }) {
  return { rows: [usePluginSetting({ status: studio.status, setting: 'flag_benchmark', label: 'Benchmark page' })] }
}
