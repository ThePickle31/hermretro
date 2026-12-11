export const FIRST_RUN = 'plugin.hermretro.first_run'
export const SETTINGS = { auto_update: true, hardware_enabled: false, live_player: true, image_generation: true }
export const STUDIO = { connectionId: 'local', profile: 'hermretro', targetProfile: 'hermretro' }

export const IMAGES = [
  { id: 'fal', label: 'FAL', status: 'ready', keys: ['FAL_KEY'] },
  { id: 'openai', label: 'OpenAI', status: 'needs_key', keys: ['OPENAI_API_KEY'] },
  { id: 'xai', label: 'xAI', status: 'needs_sign_in', keys: ['XAI_API_KEY'] }
]
export const PROVIDERS = [
  { provider: 'anthropic', label: 'Anthropic', sources: [{ id: 'a1', kind: 'shared_oauth', profile: 'default', models: ['claude-opus'] }] },
  { provider: 'openrouter', label: 'OpenRouter', sources: [{ id: 'o1', kind: 'sign_in', profile: 'work', models: ['auto'] }] }
]
export const PLAN = {
  ok: true,
  parts: { games: { bytes: 1e6, count: 2 }, history: { bytes: 1e6 }, chats: { count: 1 }, profile: { ours: true }, settings: {}, toolchain: { bytes: 1e9, custom: false }, logs: { bytes: 1e6 } }
}

export function later() {
  let done
  const promise = new Promise(resolve => { done = resolve })

  return { promise, done }
}

export function studioMenu({ act, dom, click, settle }) {
  const doc = dom.window.document
  const box = () => doc.querySelector('.cs-opt-box')
  const rowNodes = () => [...doc.querySelectorAll('.cs-opt-row')]
  const labelOf = node => node.querySelector('b').firstChild.textContent
  const row = label => rowNodes().find(node => labelOf(node) === label)
  const press = async (name, target = box(), extra = {}) => {
    await act(async () => { target.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...extra })) })
    await settle()
  }
  const point = async label => {
    await act(async () => { row(label).dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
    box().focus()
  }

  return {
    doc,
    box,
    row,
    press,
    point,
    title: () => box().querySelector('h2').textContent,
    rows: () => rowNodes().map(node => `${labelOf(node)}: ${node.querySelector('span').textContent.replace(/[◀▶︎]/g, '').replace(/\s+/g, ' ')}`.trim()),
    note: label => row(label).querySelector('b small')?.textContent,
    tone: label => row(label).querySelector('span').className.replace('cs-opt-', ''),
    dialog: () => doc.querySelector('.cs-opt-dlg [role=dialog]'),
    open: async label => {
      await act(async () => { row(label).dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true, detail: 1 })) })
      await settle(40)
    },
    enter: async label => {
      await point(label)
      await press('Enter')
      await settle(40)
    },
    studioTab: async () => {
      if (!box()) await act(async () => { doc.querySelector('.cs-opt-gear').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })) })
      await click('Studio', doc.querySelector('.cs-opt-tabs'))
      await settle(40)
    }
  }
}
