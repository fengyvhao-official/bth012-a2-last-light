import { World } from './World.js'
import { Player } from './Player.js'

const steps = { north: [0, -1], south: [0, 1], east: [1, 0], west: [-1, 0] }

export function * tides () {
  while (true) {
    for (const level of ['low', 'high']) {
      for (let left = 3; left > 0; left--) yield { level, left }
    }
  }
}

export class Game {
  constructor () {
    this.status = 'welcome'
  }

  start () {
    this.world = new World()
    this.player = new Player(this.world.start)
    this.clock = tides()
    this.tide = this.clock.next().value
    this.turn = 0
    this.status = 'playing'
    this.message = 'Find the lens to the north and the oil to the east.'
  }

  command (action) {
    if (this.status !== 'playing') return
    if (Object.hasOwn(steps, action)) {
      this.message = this.move(...steps[action])
    } else if (action === 'wait') {
      this.advance()
      this.message = 'You wait one turn. The tide clock moves on.'
    } else if (action === 'take') {
      this.message = this.take()
    } else if (action === 'use') {
      this.message = this.use()
    }
  }

  advance () {
    this.turn++
    this.tide = this.clock.next().value
  }

  move (dx, dy) {
    const { x, y } = this.player.location
    const next = this.world.at(x + dx, y + dy)
    if (!next?.walkable) return 'Open sea. Choose a land tile or a shoal.'

    // Resolve entry using the forecast the player saw before this step.
    this.player.location = next
    const lost = next.enter(this.player, this.tide.level)
    this.advance()
    if (this.player.health === 0) this.status = 'lost'
    if (lost) return `${next.hazards[0].name} hit! Lost ${lost} heart${lost === 1 ? '' : 's'}.`
    if (next.items.length) return `${next.items[0].name} found. Press E to take it.`
    if (next.terrain === 'beacon') return 'At the beacon. Press U to fit the lens and add oil.'
    if (next.terrain === 'shoal') return 'Low tide. You crossed the shoal safely.'
    return 'Clear ground. Check the tide before crossing a shoal.'
  }

  take () {
    const item = this.player.location.take()
    if (!item) return 'Nothing to take here.'
    this.player.inventory.push(item)
    return `${item.name} packed. ${item.description}`
  }

  use () {
    const player = this.player
    if (player.location.terrain === 'beacon') {
      const missing = ['Lens', 'Oil'].filter(name => !player.has(name))
      if (missing.length) return `Still needed: ${missing.join(' and ')}.`
      this.status = 'won'
      return 'The light cuts through the mist. The boats are safe.'
    }
    const tonic = player.inventory.find(item => item.name === 'Tonic')
    if (!tonic) return 'Use the lens and oil at the beacon, or find a tonic.'
    if (!tonic.use(player)) return 'Full health. Save the tonic for later.'
    player.inventory = player.inventory.filter(item => item !== tonic)
    return 'Tonic used. One heart restored.'
  }
}
