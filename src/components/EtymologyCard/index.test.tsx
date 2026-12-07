import { screen } from '@testing-library/react'
import { renderWithProviders } from '../../test-utils'
import { EtymologyCard } from '.'
import data from '../../data/phoenician.json'

describe('EtymologyCard', () => {
  it('renders the letter name, meaning and all four stages', () => {
    renderWithProviders(<EtymologyCard logogram={data[0]} total={22} prevId={22} nextId={2} />)
    expect(screen.getByRole('heading', { name: /aleph/i })).toBeInTheDocument()
    expect(screen.getByText(/ox, head of cattle/)).toBeInTheDocument()
    for (const label of ['Egyptian', 'Phoenician', 'Greek', 'Latin']) {
      expect(screen.getByText(label)).toBeInTheDocument()
    }
  })

  it('links to the previous and next letters', () => {
    renderWithProviders(<EtymologyCard logogram={data[1]} total={22} prevId={1} nextId={3} />)
    expect(screen.getByRole('link', { name: /previous/i })).toHaveAttribute('href', '/hieroglyphics/1')
    expect(screen.getByRole('link', { name: /next/i })).toHaveAttribute('href', '/hieroglyphics/3')
  })

  it('explains letters Latin never adopted', () => {
    const teth = data.find((l) => l.id === 9)!
    renderWithProviders(<EtymologyCard logogram={teth} total={22} prevId={8} nextId={10} />)
    expect(screen.getByText(/never adopted a descendant/i)).toBeInTheDocument()
  })
})
