import { describe, expect, it } from 'vitest'
import { Location } from '../src/Location.js'
import { Item } from '../src/Item.js'
import { Hazard } from '../src/Hazard.js'
import { Player } from '../src/Player.js'

describe('Location', () => {
  it('keeps independent arrays and identifies open water', () => {
    const sea = new Location(1, 2, 'water')
    const land = new Location(2, 2, 'grass')
    expect(sea.walkable).toBe(false)
    expect(land.walkable).toBe(true)
    expect(sea.items).not.toBe(land.items)
    expect(sea.hazards).not.toBe(land.hazards)
  })

  it('removes one item or returns undefined when empty', () => {
    const cell = new Location(0, 0, 'grass')
    const lens = new Item('Lens', 'Glass')
    cell.items.push(lens)
    expect(cell.take()).toBe(lens)
    expect(cell.take()).toBeUndefined()
  })

  it('applies entry hazards and reports the actual damage', () => {
    const cell = new Location(1, 1, 'shoal')
    const player = new Player(cell)
    expect(cell.enter(player, 'low')).toBe(0)
    cell.hazards.push(new Hazard('Crab', 'Pinch', 1), new Hazard('Wave', 'Spray', 2, true))
    expect(cell.enter(player, 'low')).toBe(1)
    expect(cell.enter(player, 'high')).toBe(2)
    expect(player.health).toBe(0)
  })
})
