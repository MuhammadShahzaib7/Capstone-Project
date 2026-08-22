import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App Component', () => {
  it('renders without crashing and shows the fallback loader initially', () => {
    render(<App />)
    
    // Check if the loading fallback is present since routes are lazy loaded
    expect(screen.getByText(/Loading Module.../i)).toBeInTheDocument()
  })
})
