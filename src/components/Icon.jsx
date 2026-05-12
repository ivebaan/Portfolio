const iconPaths = {
  arrow: 'M5 12h14m0 0-6-6m6 6-6 6',
  github:
    'M9 19c-4.5 1.5-4.5-2-6-2m12 4v-3.4c0-1 .1-1.6-.5-2.2 2.1-.2 4.3-1 4.3-4.5 0-1-.3-1.9-1-2.6.1-.3.4-1.4-.1-2.8 0 0-.8-.2-2.7 1a9.4 9.4 0 0 0-4.9 0c-1.9-1.2-2.7-1-2.7-1-.5 1.4-.2 2.5-.1 2.8-.7.7-1 1.6-1 2.6 0 3.5 2.2 4.3 4.3 4.5-.3.3-.5.8-.5 1.5v2.9',
  mail: 'M4 6h16v12H4z M4 7l8 6 8-6',
  phone: 'M7 4.5c1.8 5.8 5.2 9.2 11 11m-1.6 3.4c-1.1.7-2.5 1-4 1C7 20 4 17 4 12c0-1.5.3-2.9 1-4',
  location: 'M12 21s6-5.4 6-11a6 6 0 1 0-12 0c0 5.6 6 11 6 11z M12 10.5a1.5 1.5 0 1 0 0 .1',
  linkedin: 'M6 9v12M6 5.5v.5M10 21v-7a3 3 0 0 1 6 0v7M16 14c0-2 1.6-4 4-4',
  figma: 'M12 4H9.5A2.5 2.5 0 0 0 7 6.5v0A2.5 2.5 0 0 0 9.5 9H12m0-5v10m0-5h2.5A2.5 2.5 0 0 0 17 6.5v0A2.5 2.5 0 0 0 14.5 4H12m0 5h2.5A2.5 2.5 0 0 1 17 11.5v0a2.5 2.5 0 0 1-2.5 2.5H12m0-5H9.5A2.5 2.5 0 0 0 7 11.5v0A2.5 2.5 0 0 0 9.5 14H12m0 0v2.5A2.5 2.5 0 0 1 9.5 19v0A2.5 2.5 0 0 1 7 16.5V14',
}

export function Icon({ name, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}
