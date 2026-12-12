import { toolRows } from '#pages/benchmark/numbers.js'

const OTHER = 'Other'

const KINDS = [
  ['Guides', /^(skill_view|skills_list|tool_describe|tool_search)$/],
  ['Project', /^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
  ['Scenes and scripts', /^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],
  ['Art and sound', /^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
  ['Files and terminal', /^(terminal|execute_code|write_file|patch|read_file|search_files)$/],
  ['Builds and playtests', /^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
  ['Helpers', /^delegate_task$/]
]

export const kindOf = tool => KINDS.find(([, tools]) => tools.test(tool))?.[0] ?? OTHER

const total = counts => counts.reduce((sum, used) => sum + used, 0)

export function toolKinds(runs) {
  const rows = toolRows(runs)

  return [...KINDS.map(([name]) => name), OTHER]
    .map(name => ({ name, tools: rows.filter(row => kindOf(row.name) === name) }))
    .filter(kind => kind.tools.length)
    .map(kind => ({ ...kind, counts: runs.map((_, index) => total(kind.tools.map(tool => tool.counts[index]))) }))
}
