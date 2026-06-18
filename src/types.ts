export type ProductReview = {
  reviewerName: string
  comment: string
  rating: number
}

export type Product = {
  id: number
  title: string
  description: string
  category: string
  price: number
  rating: number
  brand?: string
  thumbnail: string
  images?: string[]
  reviews?: ProductReview[]
}

export type ProductsResponse = {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export type Category = string | { slug: string; name: string; url: string }

export type Filters = {
  category: string
  minPrice: string
  maxPrice: string
  brands: string[]
}
