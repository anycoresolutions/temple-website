/** The temple's mark: a shikhara with its flag. Replace with the trust's logo if it has one. */
export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 3v6M20 3l7 2.5L20 7" />
      <path d="M20 9c-5 5-9 11-9 18h18c0-7-4-13-9-18z" />
      <path d="M8 27h24v4H8zM10 31v6h20v-6" />
      <path d="M17 37v-4a3 3 0 0 1 6 0v4" />
    </svg>
  );
}
