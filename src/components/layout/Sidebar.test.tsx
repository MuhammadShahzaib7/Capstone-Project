import { render } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { Sidebar } from './Sidebar'

describe('Sidebar component', () => {
  it('renders correctly', () => {
    const { container } = render(
      <BrowserRouter>
        <Sidebar />
      </BrowserRouter>
    )
    expect(container).toBeInTheDocument()
  })
})
