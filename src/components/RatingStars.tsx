import { Star } from 'lucide-react'

type RatingStarsProps = {
  rating: number
}

export function RatingStars({ rating }: RatingStarsProps) {
  const roundedRating = Math.round(rating)

  return (
    <span className="rating-stars" aria-label={`Rated ${rating} out of 5`} title={`${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={14}
          strokeWidth={2.3}
          className={index < roundedRating ? 'rating-star filled' : 'rating-star'}
          aria-hidden="true"
        />
      ))}
      <span className="rating-value">({rating})</span>
    </span>
  )
}
