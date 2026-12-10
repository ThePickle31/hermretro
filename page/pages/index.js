import { BUILD_PAGE } from './build/index.js'
import { GAMES_PAGE } from './games/index.js'
import { EMULATOR_PAGE } from './emulator/index.js'
import { BENCHMARK_PAGE } from './benchmark/index.js'

export const PAGES = [BUILD_PAGE, GAMES_PAGE, EMULATOR_PAGE, BENCHMARK_PAGE]

export {
  createBuildPlayerVisit,
  effortLabel,
  effortLevels,
  fixedEffort,
  modelTitle,
  scaleLabel,
  SCALES,
  useNewChatModel,
  usePlayerPrefs,
  useStartPlan
} from './build/index.js'
