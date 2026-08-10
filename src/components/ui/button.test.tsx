import { render, screen } from '@testing-library/react'
import { expect, test, describe } from 'vitest'
import { Button } from './button'

describe('Button', () => {
  test('renders with default props', () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole('button', { name: /click me/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass('bg-primary text-primary-foreground')
  })

  test('renders destructive variant', () => {
    render(<Button variant="destructive">Delete</Button>)
    const button = screen.getByRole('button', { name: /delete/i })
    expect(button).toHaveClass('bg-destructive text-destructive-foreground')
  })
})
