import { vi } from 'vitest'

// Only the DOM operations used by the view and the controller are needed here.
function element () {
  return Object.assign(new EventTarget(), {
    className: '',
    dataset: {},
    textContent: '',
    focus: vi.fn(),
    setAttribute: vi.fn(),
    replaceChildren: vi.fn(),
    append: vi.fn()
  })
}

export function mockBrowser () {
  const elements = new Map()
  const byId = id => {
    if (!elements.has(id)) elements.set(id, element())
    return elements.get(id)
  }
  const button = byId('move')
  button.dataset.action = 'east'
  vi.stubGlobal('window', new EventTarget())
  vi.stubGlobal('document', {
    getElementById: byId,
    querySelectorAll: () => [button],
    createElement: element,
    documentElement: { requestFullscreen: vi.fn().mockResolvedValue() },
    fullscreenElement: null,
    exitFullscreen: vi.fn().mockResolvedValue()
  })
  return byId
}
