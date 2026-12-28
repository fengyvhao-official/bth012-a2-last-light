import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Game } from '../src/Game.js'
import { bindControls, toggleFullscreen } from '../src/controls.js'
import { mockBrowser } from './browser.js'

describe('browser input', () => {
  let game, byId
  beforeEach(() => {
    byId = mockBrowser()
    game = new Game()
    bindControls(game)
  })
  afterEach(() => vi.unstubAllGlobals())

  function key (type, value, props = {}) {
    const event = Object.assign(new Event(type, { cancelable: true }), { key: value, ...props })
    window.dispatchEvent(event)
    return event
  }

  it('starts on click and handles arrows, letters, space, take and use', () => {
    expect(key('keydown', 'ArrowUp').defaultPrevented).toBe(false)
    byId('start').dispatchEvent(new Event('click'))
    expect(game.status).toBe('playing')
    expect(key('keydown', 'ArrowUp').defaultPrevented).toBe(true)
    key('keypress', 'W')
    key('keypress', 'w')
    key('keypress', 'd')
    key('keypress', 'e')
    expect(game.player.has('Lens')).toBe(true)
    key('keypress', 'u')
    expect(game.message).toMatch(/beacon/i)
    key('keydown', ' ')
    expect(game.turn).toBe(5)
    expect(byId('turn').textContent).toBe('05')
  })

  it('ignores repeats, shortcuts and unrelated keys', () => {
    byId('start').dispatchEvent(new Event('click'))
    key('keydown', 'ArrowUp', { repeat: true })
    key('keypress', 'd', { ctrlKey: true })
    key('keydown', 'Escape')
    expect(game.turn).toBe(0)
  })

  it('dispatches a touch once and allows a separate click', () => {
    byId('start').dispatchEvent(new Event('click'))
    const touch = new Event('touchend', { cancelable: true })
    byId('move').dispatchEvent(touch)
    expect(touch.defaultPrevented).toBe(true)
    expect(game.turn).toBe(1)
    byId('move').dispatchEvent(new Event('click'))
    expect(game.turn).toBe(2)
    expect(game.player.health).toBe(2)
  })

  it('starts a new session with the replay button', () => {
    byId('start').dispatchEvent(new Event('click'))
    for (const keyName of 'ddadad') key('keypress', keyName)
    expect(game.status).toBe('lost')
    byId('again').dispatchEvent(new Event('click'))
    expect(game.status).toBe('playing')
    expect(game.player.health).toBe(3)
    expect(game.turn).toBe(0)
  })

  it('mocks entering and leaving fullscreen', async () => {
    byId('fullscreen').dispatchEvent(new Event('click'))
    expect(document.documentElement.requestFullscreen).toHaveBeenCalledOnce()
    document.fullscreenElement = document.documentElement
    await toggleFullscreen()
    expect(document.exitFullscreen).toHaveBeenCalledOnce()
  })

  it('reports refusal without losing the game', async () => {
    byId('start').dispatchEvent(new Event('click'))
    document.documentElement.requestFullscreen.mockRejectedValueOnce(new Error('denied'))
    await toggleFullscreen()
    expect(byId('notice').textContent).toMatch(/unavailable/i)
    expect(game.status).toBe('playing')
  })
})

it('connects the entry module to a fresh browser document', async () => {
  const byId = mockBrowser()
  try {
    await import('../src/main.js')
    expect(byId('welcome').hidden).toBe(false)
    byId('start').dispatchEvent(new Event('click'))
    expect(byId('board').replaceChildren.mock.calls[0]).toHaveLength(63)
  } finally {
    vi.unstubAllGlobals()
  }
})
