// Stand-in for @hermes/plugin-sdk, enough to drive the hermretro page in jsdom.
// Its react-query surface: useQuery(options) records the query (scenario.queries, scenario.fns[key],
// scenario.queryFns keyed by the full query key) and answers
// scenario[queryKey[1]] (pending until a test sets it; queryFn never runs; a function there is called with the whole
// queryKey, so a per-game query answers per game: scenario.player = key => answered(...key[3])); useQueryClient() gives
// invalidateQueries (recorded in scenario.invalidated, its queryKey each time; nothing is read again) and
// setQueryData(queryKey, value or updater) / getQueryData(queryKey) over one cache, scenario.queryData (a Map keyed by
// JSON.stringify(queryKey)), and resetQueries (scenario[queryKey[1]] goes back to unread, recorded in scenario.reset).
// Anything else from react-query is not here: add it.
import { useSyncExternalStore } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'

export const scenario = {
  // Most page tests start in an already verified studio. First-run scenarios provide the actual RPC.
  firstRun: { ok: true, state: 'ready', studio_route: true, completed: true, provider_decision: 'legacy', session: 'verified' },
  status: null, doctor: null, activity: null, queries: [], notices: [], navigations: [], storage: {},
  fns: {}, byMethod: {}, inserted: [], paramsByMethod: {}, timeoutByMethod: {}, ambient: null, routes: [], byProfile: {}, calls: [],
  // What the page copied (ctx.os.writeClipboard, in order) and showed (host.notify: { kind, message }).
  clipboard: [],
  // Gateway event listeners (host.onEvent) and the workspace tabs a plugin opened (host.openWorkspace).
  events: {}, workspaces: [],
  // The query client's cache (setQueryData / getQueryData), keyed by JSON.stringify(queryKey), and the keys it was
  // asked to read again (invalidateQueries), in order.
  queryData: new Map(), queryFns: new Map(), invalidated: [], reset: []
}

// Deliver a gateway event the way the app's tap does (contrib/events.ts): by type, then '*'.
export const emit = event => {
  for (const type of [event.type, '*']) for (const listener of scenario.events[type] ?? []) listener(event)
}

const readable = value => ({ get: () => value })
const notLoaded = () => Object.assign(new Error('unknown method'), { code: -32601 })
const identity = (name, fallback) => {
  const store = atom(undefined)
  Object.defineProperty(scenario, name, { get: store.get, set: store.set, enumerable: true })
  return { get: () => store.get() ?? fallback, listen: store.listen }
}

const connectionId = identity('connectionId', null)
const profile = identity('appProfile', 'default')

export const host = {
  state: {
    gateway: readable('open'), focusedStoredSessionId: readable('st-1'),
    focusedSessionId: { get: () => scenario.focusedSessionId === undefined ? 'rt-1' : scenario.focusedSessionId },
    connectionId,
    // The profile the app is on: scenario.appProfile, default 'default'.
    profile
  },
  activeConnectionId: connectionId.get,
  // The profile the app is on.
  request: async (method, params, timeoutMs) => {
    if (method === 'plugin.hermretro.first_run' && !(method in scenario.byMethod)) return scenario.firstRun
    scenario.calls.push(['request', method])
    scenario.lastParams = params
    scenario.paramsByMethod[method] = params
    scenario.timeoutByMethod[method] = timeoutMs
    if (method in scenario.byMethod) {
      const answer = scenario.byMethod[method]
      return typeof answer === 'function' ? answer(params) : answer
    }
    if (scenario.ambientError) throw scenario.ambientError
    if (!scenario.ambient) throw notLoaded()
    return scenario.ambient
  },
  // scenario.routesError, when set, makes the lookup fail (the app could not list its profiles).
  profileRoutes: async () => {
    scenario.calls.push(['profileRoutes'])
    if (scenario.routesError) throw scenario.routesError
    return scenario.routes
  },
  // Another profile, without switching the app to it.
  // scenario.requestProfileHook(route, method, params), when set, answers every call (a test that needs per-method answers).
  requestProfile: async (route, method, params) => {
    scenario.calls.push(['requestProfile', route.profile, method])
    if (scenario.requestProfileHook) return scenario.requestProfileHook(route, method, params)
    if (!scenario.byProfile[route.profile]) throw notLoaded()
    return scenario.byProfile[route.profile]
  },
  navigate: path => scenario.navigations.push(path),
  // A profile deleted the way the app's own dialog does it, and the gateway restarted (both recorded in calls).
  // Like the app's: deleting the profile the app is on moves the app to its default profile.
  deleteProfile: async profile => {
    const name = typeof profile === 'string' ? profile : profile?.profile
    scenario.calls.push(['deleteProfile', name, typeof profile === 'string' ? null : (profile?.connectionId ?? null)])
    if (scenario.deleteProfileError) throw scenario.deleteProfileError
    if ((scenario.appProfile ?? 'default') === name) scenario.appProfile = 'default'
  },
  // scenario.restartAnswer: what the restart resolves to (false: the user said no, or it failed).
  restartGateway: async () => { scenario.calls.push(['restartGateway']); return scenario.restartAnswer },
  notify: notice => scenario.notices.push(notice),
  // scenario.newChatError: the new chat never opens (Hermes 1.0 answers with a promise).
  newChat: async profile => {
    scenario.calls.push(['newChat', profile ?? null])
    if (scenario.newChatError) throw scenario.newChatError
  },
  composer: { insertText: async (target, text) => { scenario.calls.push(['insert', target]); scenario.inserted.push([target, text]); return true } },
  openSession: async (stored, options) => { scenario.calls.push(['openSession', stored, options?.profile ?? null]) },
  onEvent: (type, listener) => {
    (scenario.events[type] ??= new Set()).add(listener)
    return () => scenario.events[type]?.delete(listener)
  },
  // Same contract as the app's: re-opening an id fronts the existing tab; the disposer closes it and fires onClose.
  openWorkspace: (id, options) => {
    const existing = scenario.workspaces.find(tab => tab.id === id && !tab.closed)
    if (existing) { existing.options = options; existing.fronted = (existing.fronted ?? 0) + 1; return existing.close }
    const tab = { id, options, closed: false }
    tab.close = () => { if (!tab.closed) { tab.closed = true; options.onClose?.() } }
    scenario.workspaces.push(tab)
    return tab.close
  }
}

export function atom(initial) {
  let value = initial
  const listeners = new Set()
  return {
    get: () => value,
    set: next => { value = next; for (const listener of [...listeners]) listener(next) },
    listen: listener => { listeners.add(listener); return () => listeners.delete(listener) }
  }
}
const still = () => () => {}
export const useValue = store => useSyncExternalStore(store.listen ?? still, store.get, store.get)

const queryContext = queryKey => ({
  queryKey, client: { cancelQueries: async () => {} }, signal: new AbortController().signal
})

export const useQuery = options => {
  const key = options.queryKey[1]

  scenario.queries.push({ key, queryKey: options.queryKey, enabled: options.enabled, staleTime: options.staleTime, refetchOnMount: options.refetchOnMount, refetchInterval: options.refetchInterval })
  scenario.fns[key] = (context = queryContext(options.queryKey)) => options.queryFn(context)
  scenario.queryFns.set(JSON.stringify(options.queryKey), scenario.fns[key])
  const live = scenario.useQuery?.(options)
  if (live) return live

  const answer = typeof scenario[key] === 'function' ? scenario[key](options.queryKey) : scenario[key]

  return answer ?? { isPending: true, isFetching: false, data: undefined }
}

export const useQueryClient = () => scenario.queryClient ?? ({
  invalidateQueries: options => {
    scenario.invalidated.push(options?.queryKey ?? null)
    return scenario.invalidateQueriesHook?.(options)
  },
  prefetchQuery: async ({ queryKey, queryFn }) => {
    scenario.queryData.set(JSON.stringify(queryKey), await queryFn(queryContext(queryKey)))
  },
  resetQueries: options => {
    scenario.reset.push(options.queryKey)
    delete scenario[options.queryKey[1]]
  },
  cancelQueries: async () => {},
  getQueryCache: () => ({ findAll: () => [] }),
  getQueryData: queryKey => scenario.queryData.get(JSON.stringify(queryKey)),
  setQueryData: (queryKey, value) => {
    const key = JSON.stringify(queryKey)
    const next = typeof value === 'function' ? value(scenario.queryData.get(key)) : value

    scenario.queryData.set(key, next)
    return next
  }
})

const el = (tag, extra = {}) => props =>
  jsx(tag, { ...extra, 'aria-label': props['aria-label'], onClick: props.onClick, disabled: props.disabled, 'data-variant': props.variant, children: props.children ?? props.text ?? props.label })

export const Button = el('button', { type: 'button' })
export const Badge = el('span', { 'data-badge': '' })
export const CopyButton = el('button', { type: 'button', 'data-copy': '' })
export const Codicon = props => jsx('i', { 'data-icon': props.name })
export const ScrollArea = el('div')
export const Separator = () => jsx('hr', {})
export const Tip = props => props.children
// The theme on screen: scenario.theme ('light' or 'dark', default dark).
export const useTheme = () => ({ renderedMode: scenario.theme ?? 'dark', resolvedMode: scenario.theme ?? 'dark' })
// The real one renders a sandboxed iframe; here a plain one is enough to see what it was given.
export const SandboxedFrame = props => jsx('iframe', { ref: props.ref, onLoad: props.onLoad, src: props.src, title: props.title, 'data-sandbox': props.sandbox })
// data-inert: the app's own media and file previews are off (media: false, previewOnly).
export const MessageTextContent = props => jsx('div', { 'data-markdown': '', ...(props.media === false && props.previewOnly ? { 'data-inert': '' } : {}), children: props.text })
export const randomUuid = () => `uuid-${Math.random().toString(16).slice(2)}`
export const PALETTE_AREA = 'palette'
export const ROUTES_AREA = 'routes'
export const SIDEBAR_NAV_AREA = 'sidebar.nav'
// Settings rows and the dialog, as plain elements: a dialog renders its content only while open.
export const ListRow = props => jsxs('div', { 'data-row': '', children: [jsx('span', { children: props.title }), props.action ?? null] })
export const Dialog = props => (props.open ? jsx('div', { role: 'dialog', children: props.children }) : null)
export const DialogContent = props => jsx('div', { className: props.className, children: props.children })
export const DialogHeader = el('div')
export const DialogTitle = props => jsx('h2', { children: props.children })
export const DialogFooter = props => jsx('div', { className: props.className, children: props.children })
export const Input = ({ key: _key, ...props }) => jsx('input', props)
export const SegmentedControl = props =>
  jsx('div', {
    'aria-label': props['aria-label'],
    'data-segmented': '',
    children: props.options.map(option =>
      jsx('button', { 'aria-pressed': option.id === props.value, disabled: props.disabled, onClick: () => props.onChange(option.id), type: 'button', children: option.label }, option.id)
    )
  })
