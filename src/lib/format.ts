import type { Category } from '../types'

export function categorySlug(category: Category) {
  return typeof category === 'string' ? category : category.slug
}

export function categoryLabel(category: Category | string) {
  const value = typeof category === 'string' ? category : category.name
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value)
}
