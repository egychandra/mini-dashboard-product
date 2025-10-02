import { render, screen } from '@testing-library/react'
import ProductCard from '../components/ProductCard'
import '@testing-library/jest-dom'

jest.mock('next/link', () => {
  return ({ children, ...props }) => <a {...props}>{children}</a>
})

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 99.99,
  category: 'electronics',
  image: 'https://image.com/1'
}

describe('ProductCard', () => {
  it('renders product title and price', () => {
    render(<ProductCard product={mockProduct} />)
    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('$99.99')).toBeInTheDocument()
  })
})
