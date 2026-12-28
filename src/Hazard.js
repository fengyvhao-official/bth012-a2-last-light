export class Hazard {
  constructor (name, description, damage, highOnly = false) {
    this.name = name
    this.description = description
    this.damage = damage
    this.highOnly = highOnly
  }

  active (tide) {
    return !this.highOnly || tide === 'high'
  }

  apply (player, tide) {
    return this.active(tide) ? player.hurt(this.damage) : 0
  }
}
