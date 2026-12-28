import { describe, expect, it } from 'vitest'
import { World } from '../src/World.js'
import { Location } from '../src/Location.js'

describe('World', () => {
  it('builds a fresh rectangular grid with supplies and a beacon', () => {
    const world = new World()
    const grid = world.generate()
    expect(grid).toHaveLength(7)
    expect(grid.every(row => row.length === 9)).toBe(true)
    expect(grid[4][1]).not.toBe(world.start)
    expect(world.start.terrain).toBe('jetty')
    expect(world.at(8, 0).terrain).toBe('beacon')
    expect([...world].flatMap(cell => cell.items.map(item => item.name))).toEqual(['Lens', 'Oil', 'Tonic'])
    expect(world.at(3, 2).hazards[0].active('low')).toBe(false)
    expect(world.at(3, 4).hazards[0].active('low')).toBe(true)
  })

  it('looks up a square and returns undefined outside the map', () => {
    const world = new World()
    expect(world.at(2, 1)).toBeInstanceOf(Location)
    expect(world.at(2, 1).items[0].name).toBe('Lens')
    expect(world.at(-1, 0)).toBeUndefined()
    expect(world.at(9, 3)).toBeUndefined()
    expect(world.at(0, -1)).toBeUndefined()
    expect(world.at(8, 7)).toBeUndefined()
  })

  it('iterates through every location once in row order', () => {
    const world = new World()
    const cells = [...world]
    expect(new Set(cells).size).toBe(63)
    expect(cells).toHaveLength(63)
    cells.forEach((cell, index) => {
      expect(cell).toBe(world.at(index % 9, Math.floor(index / 9)))
    })
  })
})
