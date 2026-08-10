import { render } from '@testing-library/react'
import { SeverityBadge } from './severity-badge'

describe('SeverityBadge component', () => {
  it('renders correctly for high severity', () => {
    const { getByText } = render(<SeverityBadge severity="high" />)
    expect(getByText('High')).toBeInTheDocument()
  })
})
