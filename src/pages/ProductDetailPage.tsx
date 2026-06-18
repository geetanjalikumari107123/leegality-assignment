import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { AppHeader } from '../components/AppHeader'
// import { Pagination } from '../components/Pagination'
import { RatingStars } from '../components/RatingStars'
import { StatusBlock } from '../components/StatusBlock'
import { fetchProduct } from '../lib/api'
import { categoryLabel, formatCurrency } from '../lib/format'
import type { Product, ProductReview } from '../types'

type ProductDetailPageProps = {
  productId: number
  onBack: () => void
}

const fallbackReviews: ProductReview[] = [
  {
    reviewerName: 'Emily',
    rating: 4,
    comment: 'Excellent product with reliable quality and a smooth everyday experience.',
  },
  {
    reviewerName: 'John',
    rating: 4,
    comment: "Very satisfied with the performance and features. It's a great value for the money.",
  },
]

export function ProductDetailPage({ productId, onBack }: ProductDetailPageProps) {
  const [product, setProduct] = useState<Product | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProduct() {
      setLoading(true)
      setError('')
      try {
        setProduct(await fetchProduct(productId, controller.signal))
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Something went wrong.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadProduct()
    return () => controller.abort()
  }, [productId])

  const reviews = product?.reviews?.length ? product.reviews.slice(0, 2) : fallbackReviews

  return (
    <div className="commerce-frame detail-frame">
      <AppHeader searchValue={searchTerm} onSearchValueChange={setSearchTerm} onSearchSubmit={() => undefined} />

      <section className="detail-page">
        <button type="button" className="back-button" onClick={onBack}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Back</span>
        </button>

        {loading && <StatusBlock title="Loading product" message="Getting the product details." />}
        {error && !loading && <StatusBlock title="Could not load product" message={error} />}
        {product && !loading && !error && (
          <article className="detail-card">
            <div className="detail-image-panel">
              <img src={product.images?.[0] ?? product.thumbnail} alt={product.title} />
              {/* <Pagination page={1} totalPages={5} onPageChange={() => undefined} /> */}
            </div>

            <div className="detail-content">
              <h1>{product.title}</h1>
              <div className="detail-price-row">
                <strong>{formatCurrency(product.price)}</strong>
                <RatingStars rating={product.rating} />
              </div>

              <dl className="detail-facts">
                <div>
                  <dt>Brand:</dt>
                  <dd>{product.brand ?? 'Not specified'}</dd>
                </div>
                <div>
                  <dt>Category:</dt>
                  <dd>{categoryLabel(product.category)}</dd>
                </div>
              </dl>

              <section className="detail-section">
                <h2>Description</h2>
                <p>{product.description}</p>
              </section>

              <section className="detail-section reviews-section">
                <h2>Reviews</h2>
                {reviews.map((review) => (
                  <article className="review-item" key={`${review.reviewerName}-${review.comment}`}>
                    <div className="review-heading">
                      <strong>{review.reviewerName}</strong>
                      <RatingStars rating={review.rating} />
                    </div>
                    <p>{review.comment}</p>
                  </article>
                ))}
              </section>
            </div>
          </article>
        )}
      </section>
    </div>
  )
}


