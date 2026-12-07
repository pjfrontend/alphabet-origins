import { render, screen } from '@testing-library/react'
import { LogogramBox } from '.'

describe('LogogramBox', () => {
  it('shows the script label and era', () => {
    render(<LogogramBox script="phoenician" symbol={'\u{10900}'} />)
    expect(screen.getByText('Phoenician')).toBeInTheDocument()
    expect(screen.getByText(/1050 BCE/)).toBeInTheDocument()
  })

  it('shows the first variant big and the rest as "also"', () => {
    render(<LogogramBox script="latin" symbol="Vv, Ff, Uu" />)
    expect(screen.getByText(/^also/)).toHaveTextContent('Ff')
    expect(screen.getByText(/^also/)).toHaveTextContent('Uu')
  })

  it('has a friendly empty state when a script has no descendant', () => {
    render(<LogogramBox script="latin" symbol={null} />)
    expect(screen.getByText(/never made the trip/i)).toBeInTheDocument()
  })
})
