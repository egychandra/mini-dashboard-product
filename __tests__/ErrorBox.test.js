import { render, screen } from '@testing-library/react'
import ErrorBox from '../components/ErrorBox'
import '@testing-library/jest-dom'

describe('ErrorBox', () => {
  it('renders error message', () => {
    render(<ErrorBox message="Something went wrong" />)
    expect(screen.getByText(/Something went wrong/)).toBeInTheDocument()
  })
})
