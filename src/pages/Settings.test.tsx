import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from '@/components/theme-provider'
import Settings from './Settings'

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

function renderWithProviders() {
  return render(
    <ThemeProvider>
      <Settings />
    </ThemeProvider>
  )
}

describe('Settings page', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders the heading', () => {
    renderWithProviders()
    expect(screen.getByText('Settings')).toBeInTheDocument()
  })

  it('renders appearance section with theme buttons', () => {
    renderWithProviders()
    expect(screen.getByText('Appearance')).toBeInTheDocument()
    expect(screen.getByText('Light')).toBeInTheDocument()
    expect(screen.getByText('Dark')).toBeInTheDocument()
    expect(screen.getByText('System')).toBeInTheDocument()
  })

  it('renders custom guidelines section', () => {
    renderWithProviders()
    expect(screen.getByText('Custom Guidelines')).toBeInTheDocument()
  })

  it('shows empty state when no rules exist', () => {
    renderWithProviders()
    expect(screen.getByText(/No custom guidelines defined/)).toBeInTheDocument()
  })

  it('adds a new rule when form is submitted', () => {
    renderWithProviders()
    const input = screen.getByPlaceholderText(/Always use Tailwind/)
    fireEvent.change(input, { target: { value: 'Test rule' } })
    fireEvent.click(screen.getByText('Add Rule'))
    expect(screen.getByText('Test rule')).toBeInTheDocument()
  })
})
