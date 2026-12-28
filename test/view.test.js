import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Game } from '../src/Game.js'
import { render, tile } from '../src/view.js'
import { mockBrowser } from './browser.js'

describe('DOM output', () => {
  let game, byId
  beforeEach(() => {
    byId = mockBrowser()
    game = new Game()
  })
  afterEach(() => vi.unstubAllGlobals())

  it('shows the welcome screen before a world exists', () => {
    render(game)
    expect(byId('welcome').hidden).toBe(false)
    expect(byId('play').hidden).toBe(true)
    expect(byId('finish').hidden).toBe(true)
  })

  it('draws all locations, supplies, tide and health from the game', () => {
    game.start()
    for (const action of ['north', 'north', 'north', 'east', 'take']) game.command(action)
    render(game)
    expect(byId('board').replaceChildren.mock.calls[0]).toHaveLength(63)
    expect(byId('welcome').hidden).toBe(true)
    expect(byId('play').hidden).toBe(false)
    expect(byId('tide').textContent).toBe('High tide')
    expect(byId('forecast').textContent).toMatch(/2 turns/)
    expect(byId('health').dataset.health).toBe('3')
    expect(byId('pack-lens').dataset.packed).toBe('true')
    expect(byId('pack-oil').dataset.packed).toBe('false')
    expect(byId('advice').textContent).toMatch(/Lens/)
  })

  it('describes the keeper, an item and an active hazard', () => {
    game.start()
    const start = tile(game.player.location, game)
    expect(start.title).toMatch(/keeper/i)
    expect(start.append).toHaveBeenCalledOnce()
    const lens = tile(game.world.at(2, 1), game)
    expect(lens.title).toContain('Lens')
    expect(lens.className).toContain('lens')
    const shoal = game.world.at(3, 2)
    expect(tile(shoal, game).className).not.toContain('danger')
    for (let i = 0; i < 3; i++) game.command('wait')
    const high = tile(shoal, game)
    expect(high.className).toContain('danger')
    expect(high.title).toMatch(/two hearts/i)
    expect(high.setAttribute).toHaveBeenCalledWith('aria-label', high.title)
    expect(high.style).toBeUndefined()
  })

  it.each(['won', 'lost'])('shows the %s state and focuses replay', status => {
    game.start()
    game.status = status
    render(game)
    expect(byId('finish').hidden).toBe(false)
    expect(byId('finish').dataset.state).toBe(status)
    expect(byId('result').textContent).toContain(status === 'won' ? 'Beacon' : 'Tide')
    expect(byId('again').focus).toHaveBeenCalledOnce()
  })
})
