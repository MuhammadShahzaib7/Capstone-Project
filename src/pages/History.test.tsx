import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import History from './History'

function renderWithRouter() {
  return render(
    <BrowserRouter>
      <History />
    </BrowserRouter>
  )
}

describe('History page', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders the heading', () => {
    renderWithRouter()
    expect(screen.getByText('Analysis History')).toBeInTheDocument()
  })

  it('shows empty state when no analyses exist', () => {
    renderWithRouter()
    expect(screen.getByText('No analyses found')).toBeInTheDocument()
  })

  it('renders search input', () => {
    renderWithRouter()
    const searchInput = screen.getByPlaceholderText('Search projects...')
    expect(searchInput).toBeInTheDocument()
  })

  it('has a link to run first analysis', () => {
    renderWithRouter()
    const link = screen.getByText('Run First Analysis')
    expect(link).toBeInTheDocument()
    expect(link.closest('a')).toHaveAttribute('href', '/analyze')
  })
})
