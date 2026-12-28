import { beforeEach, describe, expect, it } from 'vitest'
import { Game, tides } from '../src/Game.js'

describe('Game', () => {
  let game
  beforeEach(() => {
    game = new Game()
    game.start()
  })

  function play (route) {
    for (const action of route.split(' ')) game.command(action)
  }

  it('starts and restarts with three hearts and all items in place', () => {
    const first = game.world
    play('north north north east take')
    expect(game.player.has('Lens')).toBe(true)
    game.start()
    expect(game.status).toBe('playing')
    expect(game.world).not.toBe(first)
    expect(game.world.at(2, 1).items[0].name).toBe('Lens')
    expect(game.player.location).toBe(game.world.start)
    expect(game.player.health).toBe(3)
    expect(game.player.inventory).toEqual([])
    expect(game.turn).toBe(0)
    expect(game.tide).toEqual({ level: 'low', left: 3 })
  })

  it('ignores blocked moves, unknown input and commands outside play', () => {
    const beforeStart = new Game()
    beforeStart.command('north')
    expect(beforeStart.status).toBe('welcome')
    play('west west south jump')
    expect(game.player.location).toBe(game.world.at(0, 4))
    expect(game.turn).toBe(1)
  })

  it('uses the displayed tide before advancing the turn', () => {
    play('north north east wait wait')
    expect(game.tide).toEqual({ level: 'high', left: 1 })
    play('east')
    expect(game.player.health).toBe(1)
    expect(game.tide).toEqual({ level: 'low', left: 3 })
    play('west wait east')
    expect(game.player.health).toBe(1)
    expect(game.tide.level).toBe('high')
  })

  it('waits safely and cycles between low and high every three turns', () => {
    play('east east wait wait wait wait')
    expect(game.player.health).toBe(2)
    expect(game.turn).toBe(6)
    expect(game.tide.level).toBe('low')
  })

  it('takes an item once and spends a tonic only when hurt', () => {
    play('east south south east take take use')
    expect(game.turn).toBe(4)
    expect(game.player.inventory.map(item => item.name)).toEqual(['Tonic'])
    expect(game.player.location.items).toEqual([])
    play('west north north east')
    expect(game.player.health).toBe(2)
    play('use use')
    expect(game.player.health).toBe(3)
    expect(game.player.inventory).toEqual([])
    expect(game.turn).toBe(8)
  })

  it('cannot light the beacon with oil alone', () => {
    play('east east east east east east take west north north east east north north use')
    expect(game.player.location.terrain).toBe('beacon')
    expect(game.status).toBe('playing')
    expect(game.message).toMatch(/lens/i)
    expect(game.player.has('Oil')).toBe(true)
  })

  it('needs both supplies and a use command at the beacon to win', () => {
    play('north north north east take south wait east east south south east east east take')
    play('use')
    expect(game.status).toBe('playing')
    expect(game.player.has('Lens')).toBe(true)
    expect(game.player.has('Oil')).toBe(true)
    play('west north north east east north north')
    expect(game.player.location.terrain).toBe('beacon')
    expect(game.turn).toBe(20)
    expect(game.status).toBe('playing')
    play('use south wait')
    expect(game.status).toBe('won')
    expect(game.turn).toBe(20)
    expect(game.player.health).toBe(2)
  })

  it('ends at zero hearts and freezes the final position', () => {
    play('east east west east west east west wait')
    expect(game.status).toBe('lost')
    expect(game.player.health).toBe(0)
    expect(game.player.location).toBe(game.world.at(3, 4))
    expect(game.turn).toBe(6)
  })

  it('can collect oil first and use the tonic to finish at full health', () => {
    play('south east south east take east north north east east east take')
    expect(game.player.has('Oil')).toBe(true)
    expect(game.player.has('Lens')).toBe(false)
    play('west west west north north wait wait wait wait west north west take')
    expect(game.player.has('Lens')).toBe(true)
    play('south wait east east east east east east north use north use')
    expect(game.status).toBe('won')
    expect(game.player.health).toBe(3)
    expect(game.turn).toBe(32)
    expect(game.player.has('Tonic')).toBe(false)
  })
})

describe('tides', () => {
  it('yields the number of moves left at each level', () => {
    const cycle = tides()
    const forecast = Array.from({ length: 7 }, () => cycle.next().value)
    expect(forecast.map(tide => tide.level)).toEqual(['low', 'low', 'low', 'high', 'high', 'high', 'low'])
    expect(forecast.map(tide => tide.left)).toEqual([3, 2, 1, 3, 2, 1, 3])
  })
})
