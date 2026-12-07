import './style.css'

/** The little arrow that connects one stage of the journey to the next. */
export const Divider = () => (
  <div className="divider" aria-hidden="true">
    <svg viewBox="0 0 48 16" width="48" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 8h42M37 2l7 6-7 6" />
    </svg>
  </div>
)
