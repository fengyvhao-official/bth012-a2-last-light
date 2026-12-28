export class Location {
  constructor (x, y, terrain) {
    this.x = x
    this.y = y
    this.terrain = terrain
    this.items = []
    this.hazards = []
  }

  get walkable () {
    return this.terrain !== 'water'
  }

  take () {
    return this.items.shift()
  }

  enter (player, tide) {
    return this.hazards.reduce((lost, hazard) => lost + hazard.apply(player, tide), 0)
  }
}
