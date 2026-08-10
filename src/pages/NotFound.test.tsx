import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import NotFound from './NotFound'

describe('NotFound page', () => {
  it('renders 404 text', () => {
    render(
      <BrowserRouter>
        <NotFound />
      </BrowserRouter>
    )
    expect(screen.getByText('404')).toBeInTheDocument()
  })

  it('renders the error message', () => {
    render(
      <BrowserRouter>
        <NotFound />
      </BrowserRouter>
    )
    expect(screen.getByText("This interface doesn't exist.")).toBeInTheDocument()
  })

  it('has a link back to dashboard', () => {
    render(
      <BrowserRouter>
        <NotFound />
      </BrowserRouter>
    )
    const link = screen.getByText('Return to Dashboard')
    expect(link).toBeInTheDocument()
    expect(link.closest('a')).toHaveAttribute('href', '/')
  })
})
