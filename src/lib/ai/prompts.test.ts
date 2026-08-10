import { getSystemPrompt } from './prompts'

describe('AI Prompts', () => {
  it('returns a system prompt string', () => {
    const prompt = getSystemPrompt()
    expect(typeof prompt).toBe('string')
    expect(prompt.length).toBeGreaterThan(0)
  })

  it('contains key evaluation categories', () => {
    const prompt = getSystemPrompt()
    expect(prompt).toContain('UX Clarity')
    expect(prompt).toContain('Accessibility')
    expect(prompt).toContain('Responsive Design')
    expect(prompt).toContain('Visual Hierarchy')
    expect(prompt).toContain('Interaction Design')
    expect(prompt).toContain('Content Clarity')
  })

  it('includes additional context when provided', () => {
    const prompt = getSystemPrompt('My custom context')
    expect(prompt).toContain('My custom context')
    expect(prompt).toContain('Additional Context provided by user')
  })

  it('does not include context section when none is provided', () => {
    const prompt = getSystemPrompt()
    expect(prompt).not.toContain('Additional Context provided by user')
  })

  it('mentions WCAG guidelines', () => {
    const prompt = getSystemPrompt()
    expect(prompt).toContain('WCAG')
  })

  it('mentions JSON output requirement', () => {
    const prompt = getSystemPrompt()
    expect(prompt).toContain('valid JSON')
  })
})
