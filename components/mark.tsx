export function Mark({ id, size }: { id: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#10305C" />
          <stop offset="1" stopColor="#081428" />
        </linearGradient>
      </defs>
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="10"
        fill={`url(#${id})`}
        stroke="rgba(0,173,216,0.45)"
      />
      <circle cx="12.6" cy="12.4" r="3.4" fill="#00ADD8" />
      <circle cx="27.4" cy="12.4" r="3.4" fill="#00ADD8" />
      <path
        d="M26.7 15.6A9.2 9.2 0 1 0 29.2 22.4H21.4"
        fill="none"
        stroke="#00ADD8"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
