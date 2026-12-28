import { render } from './view.js'

const letters = { w: 'north', a: 'west', s: 'south', d: 'east', e: 'take', u: 'use' }
const keys = { ArrowUp: 'north', ArrowDown: 'south', ArrowLeft: 'west', ArrowRight: 'east', ' ': 'wait' }

export async function toggleFullscreen () {
  const notice = document.getElementById('notice')
  notice.textContent = ''
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    notice.textContent = 'Fullscreen unavailable. You can keep playing in this window.'
  }
}

export function bindControls (game) {
  const dispatch = action => {
    if (game.status !== 'playing') return
    game.command(action)
    render(game)
  }
  const start = () => {
    game.start()
    render(game)
    document.getElementById('board').focus()
  }
  document.getElementById('start').addEventListener('click', start)
  document.getElementById('again').addEventListener('click', start)
  document.getElementById('fullscreen').addEventListener('click', toggleFullscreen)

  const handleKey = event => {
    if (game.status !== 'playing' || event.ctrlKey || event.metaKey || event.altKey) return
    const action = event.type === 'keydown' ? keys[event.key] : letters[event.key.toLowerCase()]
    if (!action) return
    event.preventDefault()
    if (!event.repeat) dispatch(action)
  }
  window.addEventListener('keydown', handleKey)
  window.addEventListener('keypress', handleKey)

  for (const button of document.querySelectorAll('[data-action]')) {
    const press = () => dispatch(button.dataset.action)
    button.addEventListener('click', press)
    button.addEventListener('touchend', event => {
      // Cancel the synthetic click that would otherwise repeat a tap.
      event.preventDefault()
      press()
    }, { passive: false })
  }
  render(game)
}
