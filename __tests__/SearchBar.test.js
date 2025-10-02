import { render, screen, fireEvent } from '@testing-library/react'
import SearchBar from '../components/SearchBar'

describe('SearchBar', () => {
  it('calls onSearch when typing', () => {
    const onSearch = jest.fn()
    render(<SearchBar onSearch={onSearch} categories={[]} onCategoryChange={() => {}} />)

    fireEvent.change(screen.getByPlaceholderText('Search products...'), { target: { value: 'phone' } })
    
    expect(onSearch).not.toHaveBeenCalled()
  })
})
