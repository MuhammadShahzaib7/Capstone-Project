import { render, screen, fireEvent } from '@testing-library/react'
import { VisualDiffViewer } from './visual-diff-viewer'

describe('VisualDiffViewer component', () => {
  const originalCode = '<button>Click me</button>'
  const improvedCode = '<button aria-label="Submit form">Click me</button>'

  it('renders both original and improved panels', () => {
    render(<VisualDiffViewer originalCode={originalCode} improvedCode={improvedCode} />)
    expect(screen.getByText('Original Code')).toBeInTheDocument()
    expect(screen.getByText('Improved Code')).toBeInTheDocument()
  })

  it('toggles between code and preview views', () => {
    render(<VisualDiffViewer originalCode={originalCode} improvedCode={improvedCode} />)
    const codeButtons = screen.getAllByText('Code')
    fireEvent.click(codeButtons[0])
    // After clicking code, the textarea should appear with the original code
    const textareas = document.querySelectorAll('textarea')
    expect(textareas.length).toBeGreaterThanOrEqual(1)
  })
})
