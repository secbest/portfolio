// Error state with an optional "Try again" button (useFetch's refetch skips the cache).
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <p className="error">{message}</p>
      {onRetry && (
        <button type="button" className="button ghost" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}
