import type { Category, Product, ProductsResponse } from '../types'

const API_BASE = 'https://dummyjson.com'

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, { signal })

  if (!response.ok) {
    throw new Error('Unable to load data from DummyJSON.')
  }

  return (await response.json()) as T
}

export function fetchCategories(signal?: AbortSignal) {
  return request<Category[]>('/products/categories', signal)
}

export async function fetchProducts(signal?: AbortSignal) {
  const data = await request<ProductsResponse>('/products?limit=0', signal)
  return data.products
}

export async function fetchProductsByCategory(category: string, signal?: AbortSignal) {
  const data = await request<ProductsResponse>(`/products/category/${category}?limit=0`, signal)
  return data.products
}

export function fetchProduct(productId: number, signal?: AbortSignal) {
  return request<Product>(`/products/${productId}`, signal)
}
