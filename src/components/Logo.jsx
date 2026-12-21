export default function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 280 310" aria-hidden="true">
      <path
        d="M105 20 h70 M115 20 v80 L40 250 a28 28 0 0 0 25 40 h150 a28 28 0 0 0 25 -40 L165 100 v-80"
        fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"
      />
      <path d="M78 190 L58 232 a16 16 0 0 0 14 24 h136 a16 16 0 0 0 14 -24 L202 190 Z" fill="var(--lime)" />
    </svg>
  )
}
