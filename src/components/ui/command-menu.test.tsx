import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@/components/theme-provider'
import { CommandMenu } from './command-menu'

// Mock window.matchMedia for jsdom
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

// Mock ResizeObserver as a proper class for cmdk
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// Mock scrollIntoView (not implemented in jsdom, used by cmdk)
Element.prototype.scrollIntoView = vi.fn()

function renderWithProviders() {
  return render(
    <BrowserRouter>
      <ThemeProvider>
        <CommandMenu />
      </ThemeProvider>
    </BrowserRouter>
  )
}

describe('CommandMenu component', () => {
  it('renders the trigger button', () => {
    renderWithProviders()
    expect(screen.getByText('Search or jump to...')).toBeInTheDocument()
  })

  it('opens the command menu on click', () => {
    renderWithProviders()
    fireEvent.click(screen.getByText('Search or jump to...'))
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('New Analysis')).toBeInTheDocument()
    expect(screen.getByText('History')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
  })

  it('opens the command menu with Ctrl+K', () => {
    renderWithProviders()
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true })
    expect(screen.getByPlaceholderText('Type a command or search...')).toBeInTheDocument()
  })
})
