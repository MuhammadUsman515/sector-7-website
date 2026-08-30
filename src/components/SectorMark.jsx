export default function SectorMark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M200 20 L354 110 V290 L200 380 L46 290 V110 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M200 90 L284 138 V234 L200 282 L116 234 V138 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M200 150 L232 168 V204 L200 222 L168 204 V168 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M200 20 V90" stroke="currentColor" strokeWidth="1" />
      <path d="M200 282 V380" stroke="currentColor" strokeWidth="1" />
      <path d="M354 110 L284 138" stroke="currentColor" strokeWidth="1" />
      <path d="M354 290 L284 234" stroke="currentColor" strokeWidth="1" />
      <path d="M46 110 L116 138" stroke="currentColor" strokeWidth="1" />
      <path d="M46 290 L116 234" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="3" fill="currentColor" />
    </svg>
  )
}
