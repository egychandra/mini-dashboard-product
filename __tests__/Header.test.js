import { render, screen, fireEvent } from '@testing-library/react'
import Header from '../components/Header'
import '@testing-library/jest-dom'

describe('Header', () => {
  it('renders header title', () => {
    render(<Header dark={false} onToggleTheme={() => {}} />)
    expect(screen.getByText(/Mini Dashboard/)).toBeInTheDocument()
  })

  it('calls onToggleTheme when button clicked', () => {
    const toggle = jest.fn()
    render(<Header dark={false} onToggleTheme={toggle} />)
    fireEvent.click(screen.getByRole('button'))
    expect(toggle).toHaveBeenCalled()
  })
})
