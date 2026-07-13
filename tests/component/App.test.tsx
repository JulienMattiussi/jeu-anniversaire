import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '@/App'
import { SECRET } from '@/lib/secret'

describe('App', () => {
  it('shows the cryptex and six mini-game panels', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'jeu-merci' })).toBeInTheDocument()
    expect(screen.getByText('Cryptex')).toBeInTheDocument()
    for (const title of ['Reflexe', 'Memoire', 'Devinette', 'Equilibre', 'Chifoumi', 'Cible']) {
      expect(screen.getByRole('heading', { name: new RegExp(title) })).toBeInTheDocument()
    }
  })

  it('reveals the ending once the wheels spell the secret', async () => {
    const user = userEvent.setup()
    render(<App />)

    for (let i = 0; i < SECRET.length; i++) {
      const target = SECRET[i]!
      const up = screen.getByRole('button', { name: `Molette ${i + 1} vers le bas` })
      const display = screen.getByLabelText(`Lettre molette ${i + 1}`)
      while (display.textContent !== target) {
        await user.click(up)
      }
    }

    expect(screen.getByRole('heading', { name: 'Merci !' })).toBeInTheDocument()
    const replay = screen.getByRole('button', { name: 'Rejouer' })
    expect(replay).toBeInTheDocument()
    await user.click(replay)
    expect(within(document.body).queryByText('Merci !')).not.toBeInTheDocument()
  })
})
