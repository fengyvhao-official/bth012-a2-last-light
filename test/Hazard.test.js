import { describe, expect, it, vi } from 'vitest'
import { Hazard } from '../src/Hazard.js'

describe('Hazard', () => {
  it('stores the name, description and damage', () => {
    const crab = new Hazard('Crab', 'Sharp claws', 1)
    expect(crab).toMatchObject({ name: 'Crab', description: 'Sharp claws', damage: 1 })
  })

  it('distinguishes a permanent crab from a high-tide shoal', () => {
    const crab = new Hazard('Crab', 'Claws', 1)
    const shoal = new Hazard('Surf', 'High water', 2, true)
    expect(crab.active('low')).toBe(true)
    expect(crab.active('high')).toBe(true)
    expect(shoal.active('low')).toBe(false)
    expect(shoal.active('high')).toBe(true)
  })

  it('applies damage only when active', () => {
    const player = { hurt: vi.fn(() => 1) }
    const wave = new Hazard('Surf', 'High water', 2, true)
    expect(wave.apply(player, 'low')).toBe(0)
    expect(player.hurt).not.toHaveBeenCalled()
    expect(wave.apply(player, 'high')).toBe(1)
    expect(player.hurt).toHaveBeenCalledWith(2)
  })
})
