import { render } from '@testing-library/react'
import { ReportSkeleton } from './report-skeleton'

describe('ReportSkeleton component', () => {
  it('renders correctly', () => {
    const { container } = render(<ReportSkeleton />)
    expect(container).toBeInTheDocument()
  })
})
