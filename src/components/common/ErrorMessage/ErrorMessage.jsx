export default function ErrorMessage({
  title = 'Something went wrong',
  message = 'Please try again in a moment.',
  onRetry,
  retryLabel = 'Try again',
  className = '',
}) {
  return (
    <div
      role="alert"
      className={`mx-auto flex max-w-md flex-col items-center gap-2 rounded-lg border border-danger/30 bg-surface px-4 py-6 text-center ${className}`}
    >
      <p className="font-semibold text-danger">{title}</p>
      {message && <p className="text-text-muted">{message}</p>}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 min-h-11 rounded-lg bg-primary px-4 font-medium text-white hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {retryLabel}
        </button>
      )}
    </div>
  )
}
