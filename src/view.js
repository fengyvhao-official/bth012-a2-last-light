const byId = id => document.getElementById(id)

export function tile (cell, game) {
  const node = document.createElement('div')
  const classes = ['tile', cell.terrain]
  const details = [cell.terrain]
  const item = cell.items[0]
  if (item) {
    classes.push(item.name.toLowerCase())
    details.push(item.name, item.description)
  }
  for (const hazard of cell.hazards) {
    if (hazard.active(game.tide.level)) {
      classes.push('danger', hazard.name.toLowerCase())
      details.push(hazard.name, hazard.description)
    }
  }
  if (cell === game.player.location) {
    classes.push('here')
    details.push('Keeper')
    const keeper = document.createElement('span')
    keeper.className = 'keeper'
    node.append(keeper)
  }
  node.className = classes.join(' ')
  node.title = details.join(' · ')
  node.setAttribute('role', 'img')
  node.setAttribute('aria-label', node.title)
  return node
}

export function render (game) {
  const ended = game.status === 'won' || game.status === 'lost'
  byId('welcome').hidden = game.status !== 'welcome'
  byId('play').hidden = game.status === 'welcome'
  byId('finish').hidden = !ended
  if (game.status === 'welcome') return

  const { health } = game.player
  byId('health').dataset.health = String(health)
  byId('health').setAttribute('aria-label', `${health} of 3 hearts`)
  byId('turn').textContent = String(game.turn).padStart(2, '0')
  const { level, left } = game.tide
  byId('play').dataset.tide = level
  byId('tide').textContent = level === 'high' ? 'High tide' : 'Low tide'
  byId('forecast').textContent = `${left} turn${left === 1 ? '' : 's'} until ${level === 'high' ? 'low' : 'high'} tide`
  for (const name of ['Lens', 'Oil', 'Tonic']) {
    const slot = byId(`pack-${name.toLowerCase()}`)
    const packed = game.player.has(name)
    slot.dataset.packed = String(packed)
    slot.setAttribute('aria-label', `${name}: ${packed ? 'packed' : 'missing'}`)
  }
  byId('board').replaceChildren(...Array.from(game.world, cell => tile(cell, game)))
  byId('advice').textContent = game.message
  if (ended) {
    const won = game.status === 'won'
    byId('finish').dataset.state = game.status
    byId('result').textContent = won ? 'Beacon alight' : 'Tide takes you'
    const outcome = won ? 'The fleet can sail home.' : 'No hearts left. Wait for low tide to cross safely.'
    byId('summary').textContent = `${outcome} You played ${game.turn} turns.`
    byId('again').focus()
  }
}
