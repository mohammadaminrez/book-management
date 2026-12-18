import { useDispatch, useSelector } from 'react-redux'
import { selectPage, selectTotalPages, setPage } from '@/features/books/booksSlice'

// Page numbers to show: the first, the last, and one on each side of the current page,
// with 'gap' where pages are skipped. A gap that would hide a single page shows the page.
const getPageItems = (current, total) => {
  const pages = new Set([1, total, current - 1, current, current + 1])
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const items = []
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1]
    if (prev && p - prev === 2) items.push(prev + 1)
    else if (prev && p - prev > 2) items.push(`gap-${prev}`)
    items.push(p)
  })
  return items
}

const buttonBase =
  'flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
const buttonIdle = `${buttonBase} border border-border bg-surface text-text hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-40`

const Arrow = ({ direction }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
  >
    <path d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
  </svg>
)

// Moves between result pages. The page count comes from the total results Google Books
// reports, divided by the page size. Hidden when everything fits on one page.
export default function Pagination({ className = '' }) {
  const dispatch = useDispatch()
  const page = useSelector(selectPage)
  const totalPages = useSelector(selectTotalPages)

  if (totalPages <= 1) return null

  const goTo = (target) => {
    if (target < 1 || target > totalPages || target === page) return
    dispatch(setPage(target))
    // Start the new page from the top: on a phone the buttons sit below a long list.
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <nav aria-label="Pagination" className={`flex items-center justify-between gap-2 sm:justify-center ${className}`}>
      <button
        type="button"
        onClick={() => goTo(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
        className={buttonIdle}
      >
        <Arrow direction="left" />
        <span className="hidden sm:ml-1 sm:inline">Previous</span>
      </button>

      {/* Phones: a short "Page 3 of 120" instead of a row of numbers that wouldn't fit. */}
      <p className="text-sm text-text-muted sm:hidden" aria-live="polite">
        Page <span className="font-semibold text-text">{page.toLocaleString()}</span> of{' '}
        {totalPages.toLocaleString()}
      </p>

      <ol className="hidden items-center gap-1 sm:flex">
        {getPageItems(page, totalPages).map((item) =>
          typeof item === 'string' ? (
            <li key={item} aria-hidden="true" className="px-1 text-text-muted">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                onClick={() => goTo(item)}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`Page ${item}`}
                className={
                  item === page
                    ? `${buttonBase} bg-primary text-white`
                    : buttonIdle
                }
              >
                {item.toLocaleString()}
              </button>
            </li>
          ),
        )}
      </ol>

      <button
        type="button"
        onClick={() => goTo(page + 1)}
        disabled={page >= totalPages}
        aria-label="Next page"
        className={buttonIdle}
      >
        <span className="hidden sm:mr-1 sm:inline">Next</span>
        <Arrow direction="right" />
      </button>
    </nav>
  )
}
