export class Player {
  constructor (location) {
    this.location = location
    this.inventory = []
    this.health = 3
  }

  has (name) {
    return this.inventory.some(item => item.name === name)
  }

  hurt (amount) {
    const lost = Math.min(this.health, amount)
    this.health -= lost
    return lost
  }

  heal () {
    if (this.health === 3) return false
    this.health++
    return true
  }
}
