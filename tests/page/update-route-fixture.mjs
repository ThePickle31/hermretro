// A Desktop with one local source can route both halves of a plugin reload to the same studio.
export function localStudioRoute(scenario) {
  const studio = { connectionId: 'local', profile: 'hermretro', targetProfile: 'hermretro' }
  scenario.routes = [studio]
  scenario.requestProfileHook = (route, method, params) => {
    if (route !== studio || !(method in scenario.byMethod)) throw Object.assign(new Error('method not found'), { code: -32601 })
    return scenario.byMethod[method](params)
  }
  return studio
}
