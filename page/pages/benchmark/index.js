// Benchmark: the front door of the page (its descriptor; fields in app/registry.js). Hidden behind the `benchmark`
// flag (app/flags.js), so it has no register, listens or contributes.
import { Benchmark } from './benchmark-page.js'
import { BENCHMARK_CSS } from './benchmark.css.js'

export const BENCHMARK_PAGE = {
  id: 'benchmark',
  label: 'Benchmark',
  Page: Benchmark,
  css: [BENCHMARK_CSS],
  flag: 'benchmark'
}
