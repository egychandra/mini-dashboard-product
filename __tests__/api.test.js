import { api, fetchProducts, fetchProductById, fetchProductsByCategory, fetchCategories } from '../lib/api'

describe('API wrapper', () => {
  beforeEach(() => {
    jest.spyOn(api, 'get').mockClear()
  })

  it('fetchProducts calls /products', async () => {
    api.get.mockResolvedValue({ data: [{ id: 1 }] })
    const data = await fetchProducts()
    expect(api.get).toHaveBeenCalledWith('/products')
    expect(data[0].id).toBe(1)
  })

  it('fetchProductById calls /products/:id', async () => {
    api.get.mockResolvedValue({ data: { id: 99 } })
    const data = await fetchProductById(99)
    expect(api.get).toHaveBeenCalledWith('/products/99')
    expect(data.id).toBe(99)
  })

  it('fetchProductsByCategory calls /products/category/:cat', async () => {
    api.get.mockResolvedValue({ data: [{ id: 5 }] })
    const data = await fetchProductsByCategory('electronics')
    expect(api.get).toHaveBeenCalledWith('/products/category/electronics')
    expect(data[0].id).toBe(5)
  })

  it('fetchCategories calls /products/categories', async () => {
    api.get.mockResolvedValue({ data: ['electronics'] })
    const data = await fetchCategories()
    expect(api.get).toHaveBeenCalledWith('/products/categories')
    expect(data[0]).toBe('electronics')
  })
})
