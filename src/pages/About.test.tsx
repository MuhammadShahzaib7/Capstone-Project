import { render, screen } from '@testing-library/react'
import About from './About'

describe('About page', () => {
  it('renders the heading', () => {
    render(<About />)
    expect(screen.getByText('About UI Evolution')).toBeInTheDocument()
  })

  it('renders the AI limitations note', () => {
    render(<About />)
    expect(screen.getByText('Important Note on AI limitations')).toBeInTheDocument()
  })

  it('renders the description text', () => {
    render(<About />)
    expect(screen.getByText(/AI-powered frontend UX optimization/)).toBeInTheDocument()
  })
})
