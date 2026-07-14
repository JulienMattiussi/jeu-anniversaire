import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '@/App'
import { SECRET } from '@/lib/secret'

describe('App', () => {
  it('shows the cryptex and five mini-game panels', () => {
    render(<App />)
    expect(screen.getByLabelText('Lettre molette 1')).toBeInTheDocument()
    for (const title of ['Morse', 'Picross', 'Devinette', 'Taquin', 'Comptage']) {
      expect(screen.getByRole('heading', { name: new RegExp(title) })).toBeInTheDocument()
    }
  })

  it('reveals the ending once the wheels spell the secret', async () => {
    const user = userEvent.setup()
    render(<App />)

    for (let i = 0; i < SECRET.length; i++) {
      const target = SECRET[i]!
      const down = screen.getByRole('button', { name: `Molette ${i + 1} vers le bas` })
      while (screen.getByLabelText(`Lettre molette ${i + 1}`).textContent !== target) {
        await user.click(down)
      }
    }

    expect(screen.getByRole('heading', { name: 'Merci !' })).toBeInTheDocument()
    const replay = screen.getByRole('button', { name: 'Rejouer' })
    expect(replay).toBeInTheDocument()
    await user.click(replay)
    expect(within(document.body).queryByText('Merci !')).not.toBeInTheDocument()
  })
})
