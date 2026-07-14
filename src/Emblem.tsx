interface EmblemProps {
  className?: string
}

export default function Emblem({ className }: EmblemProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 4.6 L17.6 6.8 L17.6 12 C17.6 15.9 15.1 18.4 12 19.6 C8.9 18.4 6.4 15.9 6.4 12 L6.4 6.8 Z" />
      <line x1="3.4" y1="3.4" x2="19.4" y2="19" />
      <line x1="3.5" y1="6.5" x2="6.5" y2="3.5" />
      <circle cx="2.4" cy="2.4" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  )
}
