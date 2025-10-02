import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000
})

export async function fetchProducts() {
  const res = await api.get('/products')
  return res.data
}

export async function fetchProductById(id) {
  const res = await api.get(`/products/${id}`)
  return res.data
}

export async function fetchProductsByCategory(category) {
  const res = await api.get(`/products/category/${encodeURIComponent(category)}`)
  return res.data
}

export async function fetchCategories() {
  const res = await api.get('/products/categories')
  return res.data
}
