import { analysisResultSchema, issueSchema, recommendationSchema, codeImprovementSchema } from './schemas'

describe('AI Zod Schemas', () => {
  describe('recommendationSchema', () => {
    it('parses a valid recommendation', () => {
      const input = { title: 'Fix contrast', description: 'Increase contrast', effort: 'small', impact: 'high' }
      const result = recommendationSchema.parse(input)
      expect(result.title).toBe('Fix contrast')
    })

    it('uses catch defaults for missing fields', () => {
      const result = recommendationSchema.parse({})
      expect(result.title).toBe('Recommendation')
      expect(result.effort).toBe('medium')
    })
  })

  describe('issueSchema', () => {
    it('parses a valid issue', () => {
      const input = {
        id: '1', title: 'Missing alt', category: 'Accessibility',
        severity: 'high', description: 'No alt text', evidence: 'img tag',
        impact: 'Screen readers fail', recommendation: 'Add alt',
        estimatedEffort: 'small', confidence: 0.9
      }
      const result = issueSchema.parse(input)
      expect(result.title).toBe('Missing alt')
      expect(result.confidence).toBe(0.9)
    })

    it('uses catch defaults for missing fields', () => {
      const result = issueSchema.parse({})
      expect(result.id).toBe('1')
      expect(result.severity).toBe('medium')
      expect(result.confidence).toBe(0.8)
    })
  })

  describe('analysisResultSchema', () => {
    it('parses a full valid analysis result', () => {
      const input = {
        summary: 'Good UI', overallScore: 85,
        categoryScores: { uxClarity: 90, accessibility: 80, responsiveDesign: 75, visualHierarchy: 85, interactionDesign: 70, contentClarity: 88 },
        issues: [], quickWins: [],
        priorityPlan: { now: [], next: [], later: [] },
        positiveFindings: ['Good contrast'], confidence: 0.9, limitations: []
      }
      const result = analysisResultSchema.parse(input)
      expect(result.overallScore).toBe(85)
      expect(result.categoryScores.uxClarity).toBe(90)
    })

    it('uses catch defaults for completely empty input', () => {
      const result = analysisResultSchema.parse({})
      expect(result.summary).toBe('AI provided no summary.')
      expect(result.overallScore).toBe(50)
      expect(result.categoryScores.uxClarity).toBe(50)
    })
  })

  describe('codeImprovementSchema', () => {
    it('parses a valid improvement', () => {
      const input = {
        improvedCode: '<button>OK</button>',
        changes: [{ category: 'A11y', description: 'Added label', reason: 'Screen reader' }],
        preservedFunctionality: ['Click handler'],
        remainingConcerns: ['Color contrast']
      }
      const result = codeImprovementSchema.parse(input)
      expect(result.changes).toHaveLength(1)
    })

    it('uses catch defaults for empty input', () => {
      const result = codeImprovementSchema.parse({})
      expect(result.improvedCode).toBe('')
      expect(result.changes).toEqual([])
    })
  })
})
