import { useId } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectPageSize, setPageSize } from '@/features/books/booksSlice'
import { PAGE_SIZES } from '@/utils/constants'

// Picks how many books show per page. Changing it goes back to page 1,
// and the books listener runs the search again.
export default function PageSizeSelect({ className = '' }) {
  const dispatch = useDispatch()
  const pageSize = useSelector(selectPageSize)
  const id = useId()

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm text-text-muted">
        Per page
      </label>
      <div className="relative">
        {/* A native select: phones open their own picker, which is easy to tap. */}
        <select
          id={id}
          value={pageSize}
          onChange={(event) => dispatch(setPageSize(Number(event.target.value)))}
          // text-base (16px) keeps iOS Safari from zooming in on focus.
          className="min-h-11 cursor-pointer appearance-none rounded-lg border border-border bg-surface pr-9 pl-3 text-base text-text focus:border-primary focus:outline-2 focus:outline-primary/30"
        >
          {PAGE_SIZES.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-text-muted"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  )
}
