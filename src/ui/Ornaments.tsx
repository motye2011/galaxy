export function CornerOrnament({
  className = '',
  size = 150,
}: {
  className?: string
  size?: number
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 178 L2 58 C2 28 24 6 54 6 L178 6"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.5"
      />
      <path
        d="M12 178 L12 64 C12 38 30 16 58 16 L178 16"
        stroke="currentColor"
        strokeWidth="0.45"
        opacity="0.28"
      />
      <path
        d="M12 64 C40 64 60 44 60 20 C60 9 51 2 41 2 C31 2 24 10 24 19 C24 29 32 36 41 36"
        stroke="currentColor"
        strokeWidth="0.85"
        opacity="0.7"
      />
      <path
        d="M60 16 C60 42 80 62 106 62 C122 62 132 52 132 40 C132 31 125 25 118 25 C110 25 105 31 105 37"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.55"
      />
      <path
        d="M22 100 C42 100 56 88 56 70"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.4"
      />
      <path
        d="M100 22 C100 34 92 42 82 42"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.4"
      />
      <circle cx="41" cy="19" r="1.7" fill="currentColor" opacity="0.75" />
      <circle cx="118" cy="37" r="1.2" fill="currentColor" opacity="0.6" />
      <circle cx="82" cy="42" r="0.9" fill="currentColor" opacity="0.5" />
    </svg>
  )
}

export function Divider({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 260 18"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d="M0 9 H96" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
      <path d="M164 9 H260" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
      <path d="M130 3 L137 9 L130 15 L123 9 Z" stroke="currentColor" strokeWidth="0.7" />
      <path d="M130 6.4 L133.6 9 L130 11.6 L126.4 9 Z" fill="currentColor" opacity="0.6" />
      <circle cx="112" cy="9" r="1.1" fill="currentColor" opacity="0.55" />
      <circle cx="148" cy="9" r="1.1" fill="currentColor" opacity="0.55" />
    </svg>
  )
}

export function RoseSigil({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M24 42 C 12.5 34 7 27.4 7 20.4 C 7 14 12 9.6 17.4 9.6 C 20.6 9.6 23 11.4 24 13.7 C 25 11.4 27.4 9.6 30.6 9.6 C 36 9.6 41 14 41 20.4 C 41 27.4 35.5 34 24 42 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M24 15 V 33"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.45"
      />
      <path
        d="M16 22 C 20.5 24 23 27.5 24 32"
        stroke="currentColor"
        strokeWidth="0.55"
        opacity="0.35"
      />
      <path
        d="M32 22 C 27.5 24 25 27.5 24 32"
        stroke="currentColor"
        strokeWidth="0.55"
        opacity="0.35"
      />
      <circle cx="24" cy="20" r="1.15" fill="currentColor" opacity="0.55" />
    </svg>
  )
}
