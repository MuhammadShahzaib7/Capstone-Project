import { render } from '@testing-library/react'
import { ScoreRadar } from './score-radar'

describe('ScoreRadar component', () => {
  it('renders without crashing', () => {
    const data = {
      uxClarity: 80,
      accessibility: 70,
      responsiveDesign: 60,
      visualHierarchy: 90,
      interactionDesign: 75,
      contentClarity: 85,
    }
    const { container } = render(<ScoreRadar data={data} />)
    expect(container).toBeInTheDocument()
  })

  it('renders with zero scores', () => {
    const data = {
      uxClarity: 0,
      accessibility: 0,
      responsiveDesign: 0,
      visualHierarchy: 0,
      interactionDesign: 0,
      contentClarity: 0,
    }
    const { container } = render(<ScoreRadar data={data} />)
    expect(container).toBeInTheDocument()
  })
})
