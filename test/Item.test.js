import { describe, expect, it, vi } from 'vitest'
import { Item } from '../src/Item.js'

describe('Item', () => {
  it('keeps the name, description and available actions', () => {
    const actions = { use: () => true }
    const item = new Item('Tonic', 'Heal one heart', actions)
    expect(item.name).toBe('Tonic')
    expect(item.description).toBe('Heal one heart')
    expect(item.actions).toBe(actions)
  })

  it('runs a tonic action and reports whether it helped', () => {
    const player = { heal: vi.fn().mockReturnValueOnce(true).mockReturnValueOnce(false) }
    const item = new Item('Tonic', 'Heal', { use: target => target.heal() })
    expect(item.use(player)).toBe(true)
    expect(item.use(player)).toBe(false)
    expect(player.heal).toHaveBeenCalledTimes(2)
  })

  it('leaves a passive supply unchanged when used alone', () => {
    const lens = new Item('Lens', 'Focus the beam')
    expect(lens.use({})).toBe(false)
    expect(lens.name).toBe('Lens')
  })
})
