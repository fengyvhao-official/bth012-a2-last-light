export class Item {
  constructor (name, description, actions = {}) {
    this.name = name
    this.description = description
    this.actions = actions
  }

  use (player) {
    return this.actions.use?.(player) ?? false
  }
}
