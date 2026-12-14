import React from 'react';

export function WhatsAppIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.002 3C8.832 3 3 8.83 3 16c0 2.486.7 4.912 2.025 7.015L3.36 28.64l5.78-1.613A12.94 12.94 0 0 0 16.002 29C23.17 29 29 23.17 29 16S23.17 3 16.002 3Zm0 23.58a10.52 10.52 0 0 1-5.367-1.468l-.385-.228-3.43.957.934-3.344-.25-.398A10.54 10.54 0 0 1 5.42 16c0-5.834 4.748-10.58 10.582-10.58 5.833 0 10.58 4.746 10.58 10.58 0 5.833-4.747 10.58-10.58 10.58Zm5.803-7.926c-.318-.16-1.881-.928-2.172-1.034-.292-.106-.504-.16-.716.159-.212.318-.822 1.034-1.008 1.246-.186.213-.371.24-.69.08-.318-.16-1.343-.495-2.558-1.578-.946-.843-1.584-1.884-1.77-2.202-.185-.318-.02-.49.14-.649.143-.143.318-.371.477-.557.16-.186.212-.318.318-.53.106-.212.053-.398-.026-.557-.08-.16-.716-1.725-.981-2.362-.258-.62-.52-.536-.716-.546-.186-.009-.398-.011-.61-.011-.212 0-.557.08-.849.398-.292.318-1.114 1.088-1.114 2.653s1.14 3.077 1.3 3.29c.159.212 2.244 3.427 5.437 4.805.76.328 1.353.524 1.815.67.762.243 1.456.208 2.004.126.611-.091 1.881-.769 2.146-1.512.265-.742.265-1.379.186-1.512-.08-.132-.292-.212-.61-.371Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function VaccineShieldIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 3.25L23.25 7.1V13.4C23.25 18.88 19.3 23.82 14 25.25C8.7 23.82 4.75 18.88 4.75 13.4V7.1L14 3.25Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M14 9.5V17.5M10 13.5H18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LocationPinIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 24.5C14 24.5 21.75 17.75 21.75 11.75C21.75 7.47 18.28 4 14 4C9.72 4 6.25 7.47 6.25 11.75C6.25 17.75 14 24.5 14 24.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle
        cx="14"
        cy="11.5"
        r="2.75"
        stroke="currentColor"
        strokeWidth="1.9"
      />
    </svg>
  );
}

export function GoogleLogoIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function OutlinedStarIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 3.25L14.68 8.68L20.67 9.55L16.33 13.78L17.36 19.75L12 16.93L6.64 19.75L7.67 13.78L3.33 9.55L9.32 8.68L12 3.25Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChildStageIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
      <circle cx="14" cy="9.5" r="3.5" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8.5 22.5C8.5 18.9 10.95 16.25 14 16.25C17.05 16.25 19.5 18.9 19.5 22.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M12.5 5.2C13.3 4.3 14.7 4.3 15.5 5.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TeenStageIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
      <circle cx="14" cy="8.75" r="3.25" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M7.75 22.75C7.75 18.6 10.55 15.5 14 15.5C17.45 15.5 20.25 18.6 20.25 22.75"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M14 15.5V19.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AdultStageIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
      <circle cx="10.25" cy="9" r="2.75" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.75" cy="9" r="2.75" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M5.25 22.25C5.25 18.6 7.45 16 10.25 16C11.9 16 13.3 16.85 14 18.2C14.7 16.85 16.1 16 17.75 16C20.55 16 22.75 18.6 22.75 22.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SeniorStageIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
      <circle cx="14" cy="8.5" r="3.25" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8.25 22.5C8.25 18.7 10.8 15.75 14 15.75C17.2 15.75 19.75 18.7 19.75 22.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M11.6 19.15C12.25 19.9 13.08 20.25 14 20.25C14.92 20.25 15.75 19.9 16.4 19.15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
