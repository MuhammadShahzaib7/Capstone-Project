import { render } from '@testing-library/react'
import { TrendChart } from './trend-chart'
import type { SavedAnalysis } from '@/lib/storage'

const mockAnalysis: SavedAnalysis = {
  id: '1',
  projectId: 'p1',
  projectName: 'Test Project',
  date: new Date().toISOString(),
  analysisType: 'UI/UX Review',
  device: 'Desktop',
  result: {
    summary: 'Test',
    overallScore: 75,
    categoryScores: { uxClarity: 80, accessibility: 70, responsiveDesign: 60, visualHierarchy: 90, interactionDesign: 75, contentClarity: 85 },
    issues: [],
    quickWins: [],
    priorityPlan: { now: [], next: [], later: [] },
    positiveFindings: [],
    confidence: 0.8,
    limitations: [],
  },
}

describe('TrendChart component', () => {
  it('renders "not enough data" message with fewer than 2 analyses', () => {
    const { getByText } = render(<TrendChart analyses={[mockAnalysis]} />)
    expect(getByText('Not enough data for trend analysis.')).toBeInTheDocument()
  })

  it('renders chart with 2 or more analyses', () => {
    const second = { ...mockAnalysis, id: '2', date: new Date(Date.now() + 86400000).toISOString(), result: { ...mockAnalysis.result, overallScore: 85 } }
    const { container } = render(<TrendChart analyses={[mockAnalysis, second]} />)
    expect(container.querySelector('.recharts-responsive-container')).toBeInTheDocument()
  })
})
