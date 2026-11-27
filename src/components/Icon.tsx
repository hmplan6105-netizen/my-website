interface IconProps {
  name?: string
  className?: string
  strokeWidth?: number
}

export default function Icon({ name = '', className = 'h-5 w-5', strokeWidth = 1.8 }: IconProps) {
  const k = name.trim().toLowerCase()

  if (k === 'mail' || k === 'email') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    )
  }

  if (k === 'phone' || k === 'tel') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    )
  }

  if (k === 'wechat' || k === 'wx') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M9.5 4C5.36 4 2 6.69 2 10c0 1.89 1.08 3.57 2.77 4.67L4 17.5l3.04-1.52c.78.22 1.61.34 2.46.34.34 0 .68-.02 1.01-.05-.21-.67-.33-1.38-.33-2.12 0-3.87 3.58-7 8-7 .23 0 .46.01.69.03C17.75 5.65 13.97 4 9.5 4zm-2.5 4.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zm5 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zm5.22 2.65c-3.31 0-6 2.24-6 5s2.69 5 6 5c.76 0 1.49-.12 2.16-.34L22.5 22l-.64-2.14C23.22 18.92 24 17.6 24 16.15c0-2.76-2.69-5-5.78-5zm-2.02 3.35a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm4.04 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
      </svg>
    )
  }

  if (k === 'qq') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2.2c-3.45 0-5.6 2.55-5.6 6.2 0 1.45.32 2.74.74 3.74-.98 1.18-2.44 3.04-2.64 4.86-.08.73.32 1.25.92 1.25.56 0 1.18-.42 1.72-1.15.62 1.42 1.56 2.55 2.74 3.12-.78.42-1.38.98-1.38 1.58 0 .88 1.55 1.6 3.5 1.6 1.25 0 2.35-.3 2.98-.75.63.45 1.73.75 2.98.75 1.95 0 3.5-.72 3.5-1.6 0-.6-.6-1.16-1.38-1.58 1.18-.57 2.12-1.7 2.74-3.12.54.73 1.16 1.15 1.72 1.15.6 0 1-.52.92-1.25-.2-1.82-1.66-3.68-2.64-4.86.42-1 .74-2.29.74-3.74 0-3.65-2.15-6.2-5.6-6.2zm-2.3 5.3a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1zm4.6 0a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1zM12 10.6c1.45 0 2.4.65 2.4 1.35 0 .55-.65.95-1.45 1.05.55.25.95.65.95 1.05 0 .65-.85 1.15-1.9 1.15s-1.9-.5-1.9-1.15c0-.4.4-.8.95-1.05-.8-.1-1.45-.5-1.45-1.05 0-.7.95-1.35 2.4-1.35z" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8" />
    </svg>
  )
}