import { render } from '@testing-library/react'
import LoadingSpinner from '../components/LoadingSpinner'

describe('LoadingSpinner', () => {
  it('renders spinner without crashing', () => {
    const { container } = render(<LoadingSpinner />)
    expect(container.querySelector('div')).toBeTruthy()
  })
})
