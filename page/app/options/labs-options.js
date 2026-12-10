import { usePluginSetting } from './plugin-setting.js'

const forcedOn = status => status?.flag_benchmark === false && Boolean(status.flags?.includes('benchmark'))

export function useLabsOptions({ studio }) {
  const { status } = studio

  return { rows: [usePluginSetting({ status, setting: 'flag_benchmark', label: 'Benchmark page', forcedOn: forcedOn(status) })] }
}
