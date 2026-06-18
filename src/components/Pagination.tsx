import { ArrowLeft, ArrowRight } from 'lucide-react'

type PaginationProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="pagination" aria-label="Pagination">
      <button type="button" className="pagination-nav-button" disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Previous</span>
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button
        type="button"
        className="pagination-nav-button"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <span>Next</span>
        <ArrowRight size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
