// Loading state. role="status" makes screen readers announce it; the spin is switched off for reduced-motion users in CSS.
export default function Spinner({ label = 'Loading…' }) {
  return (
    <p className="spinner-row" role="status">
      <span className="spinner" aria-hidden="true" />
      {label}
    </p>
  )
}
