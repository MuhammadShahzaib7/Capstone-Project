import { render, screen } from '@testing-library/react'
import { expect, test, describe } from 'vitest'
import { ScoreRing } from './score-ring'

describe('ScoreRing', () => {
  test('renders score correctly', () => {
    render(<ScoreRing score={85} />)
    expect(screen.getByText('85')).toBeInTheDocument()
    expect(screen.getByText('/ 100')).toBeInTheDocument()
  })

  test('applies correct color for high score', () => {
    const { container } = render(<ScoreRing score={95} />)
    // Find the second circle which represents the progress
    const circles = container.querySelectorAll('circle')
    expect(circles[1]).toHaveClass('text-green-500')
  })

  test('applies correct color for low score', () => {
    const { container } = render(<ScoreRing score={45} />)
    const circles = container.querySelectorAll('circle')
    expect(circles[1]).toHaveClass('text-red-500')
  })
})
