import { Location } from './Location.js'
import { Item } from './Item.js'
import { Hazard } from './Hazard.js'

// Rows run north to south. Only the open sea (~) blocks the keeper.
const chart = [
  '~~..~~~.B',
  '~.L.~..~.',
  '~..=..C..',
  '..~~.~=~~',
  '.S.C...O.',
  '~..~.=..~',
  '~~.T..~~~'
]

export class World {
  constructor () {
    this.grid = this.generate()
    this.start = [...this].find(cell => cell.terrain === 'jetty')
  }

  generate () {
    const terrain = { '~': 'water', '=': 'shoal', S: 'jetty', B: 'beacon' }
    return chart.map((row, y) => [...row].map((symbol, x) => {
      const cell = new Location(x, y, terrain[symbol] ?? 'grass')
      if (symbol === 'L') cell.items.push(new Item('Lens', 'Focuses the light.'))
      if (symbol === 'O') cell.items.push(new Item('Oil', 'Fuels the beacon.'))
      if (symbol === 'T') {
        cell.items.push(new Item('Tonic', 'Restores one heart.', { use: player => player.heal() }))
      }
      if (symbol === 'C') cell.hazards.push(new Hazard('Crab', 'A pinch costs one heart.', 1))
      if (symbol === '=') cell.hazards.push(new Hazard('Surf', 'High tide costs two hearts.', 2, true))
      return cell
    }))
  }

  at (x, y) {
    return this.grid[y]?.[x]
  }

  * [Symbol.iterator] () {
    for (const row of this.grid) yield * row
  }
}
