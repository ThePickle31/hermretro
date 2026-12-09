// Benchmark: the front door of the page (its descriptor; fields in app/registry.js). Hidden behind the `benchmark`
// flag (app/flags.js), so it has no register, listens or contributes.
import { Benchmark } from './benchmark-page.js'
import { BENCHMARK_CSS } from './benchmark.css.js'
import { BOARD_CSS } from './board.css.js'
import { RUN_CSS } from './run.css.js'
import { SETUP_CSS } from './setup.css.js'

export const BENCHMARK_PAGE = {
  id: 'benchmark',
  label: 'Benchmark',
  Page: Benchmark,
  pad: 'flush',
  css: [BENCHMARK_CSS, SETUP_CSS, BOARD_CSS, RUN_CSS],
  flag: 'benchmark'
}
