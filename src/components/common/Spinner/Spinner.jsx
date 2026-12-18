const SIZES = {
  sm: 'size-5 border-2',
  md: 'size-8 border-[3px]',
  lg: 'size-12 border-4',
}

export default function Spinner({ size = 'md', label = 'Loading…', className = '' }) {
  return (
    <div role="status" className={`flex items-center justify-center py-6 ${className}`}>
      <span
        aria-hidden="true"
        className={`${SIZES[size] ?? SIZES.md} animate-spin rounded-full border-primary-soft border-t-primary motion-reduce:[animation-duration:1.5s]`}
      />
      <span className="sr-only">{label}</span>
    </div>
  )
}
