import { describe, expect, it } from 'vitest'
import { Player } from '../src/Player.js'
import { Location } from '../src/Location.js'
import { Item } from '../src/Item.js'

describe('Player', () => {
  it('starts at the supplied location with an empty inventory', () => {
    const start = new Location(1, 4, 'jetty')
    const player = new Player(start)
    expect(player.location).toBe(start)
    expect(player.inventory).toEqual([])
    expect(player.health).toBe(3)
  })

  it('finds an item by name and reports missing items', () => {
    const player = new Player(new Location(0, 0, 'grass'))
    player.inventory.push(new Item('Lens', 'Focus the light.'))
    expect(player.has('Lens')).toBe(true)
    expect(player.has('Oil')).toBe(false)
  })

  it('limits damage and healing to the range from zero to three', () => {
    const player = new Player(new Location(0, 0, 'grass'))
    expect(player.heal()).toBe(false)
    expect(player.health).toBe(3)
    expect(player.hurt(5)).toBe(3)
    expect(player.health).toBe(0)
    expect(player.heal()).toBe(true)
    expect(player.health).toBe(1)
  })
})
