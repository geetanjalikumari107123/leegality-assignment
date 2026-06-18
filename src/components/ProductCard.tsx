import { RatingStars } from './RatingStars'
import { formatCurrency } from '../lib/format'
import type { Product } from '../types'

type ProductCardProps = {
  product: Product
  onOpen: (id: number) => void
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  return (
    <button type="button" className="product-card" onClick={() => onOpen(product.id)}>
      <span className="image-wrap">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </span>
      <span className="product-info">
        <span className="product-title">{product.title}</span>
        <span className="product-meta">
          <strong>{formatCurrency(product.price)}</strong>
          <RatingStars rating={product.rating} />
        </span>
      </span>
    </button>
  )
}
