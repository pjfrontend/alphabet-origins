import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test-utils'
import { App } from '.'

describe('App routing', () => {
  it('shows Aleph on the home page', () => {
    renderWithProviders(<App />, '/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Hieroglyphic Origins/i)
    expect(screen.getByRole('heading', { level: 3, name: /aleph/i })).toBeInTheDocument()
  })

  it('shows the explanatory field notes', () => {
    renderWithProviders(<App />, '/')
    expect(screen.getByText(/what i was trying to do/i)).toBeInTheDocument()
  })

  it('shows the letter from the URL', () => {
    renderWithProviders(<App />, '/hieroglyphics/13')
    expect(screen.getByRole('heading', { level: 3, name: /mem/i })).toBeInTheDocument()
  })

  it('falls back to Aleph for an unknown letter', () => {
    renderWithProviders(<App />, '/hieroglyphics/999')
    expect(screen.getByRole('heading', { level: 3, name: /aleph/i })).toBeInTheDocument()
  })

  it('marks the active tile and moves when another is clicked', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />, '/')
    expect(screen.getByRole('link', { name: /^Aleph,/ })).toHaveAttribute('aria-current', 'true')
    await user.click(screen.getByRole('link', { name: /^Bet,/ }))
    expect(screen.getByRole('heading', { level: 3, name: /bet/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /^Bet,/ })).toHaveAttribute('aria-current', 'true')
  })

  it('steps forward with the Next link', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />, '/')
    await user.click(screen.getByRole('link', { name: /next/i }))
    expect(screen.getByRole('heading', { level: 3, name: /bet/i })).toBeInTheDocument()
  })

  it('steps with the arrow keys', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />, '/')
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('heading', { level: 3, name: /bet/i })).toBeInTheDocument()
    await user.keyboard('{ArrowLeft}{ArrowLeft}')
    // wraps around to the last letter
    expect(screen.getByRole('heading', { level: 3, name: /taw/i })).toBeInTheDocument()
  })
})

describe('Write page', () => {
  it('starts empty with a hint', () => {
    renderWithProviders(<App />, '/write')
    expect(screen.getByText(/nothing yet/i)).toBeInTheDocument()
  })

  it('turns typed text into glyphs in every script', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />, '/write')
    await user.type(screen.getByLabelText(/text to translate/i), 'ab c')
    expect(screen.getAllByRole('link', { name: /^Egyptian / })).toHaveLength(3)
    expect(screen.getAllByRole('link', { name: /^Phoenician / })).toHaveLength(3)
    expect(screen.getAllByRole('link', { name: /^Greek / })).toHaveLength(3)
    expect(screen.getAllByRole('link', { name: /^Latin / })).toHaveLength(3)
  })

  it('fills the input from an example chip and clears it again', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />, '/write')
    await user.click(screen.getByRole('button', { name: 'alphabet' }))
    expect(screen.getByLabelText(/text to translate/i)).toHaveValue('alphabet')
    await user.click(screen.getByRole('button', { name: /clear/i }))
    expect(screen.getByLabelText(/text to translate/i)).toHaveValue('')
  })
})
