import React from 'react';

export type IconName =
  | 'pyq'
  | 'quiz'
  | 'mock-test'
  | 'crystal'
  | 'qapf'
  | 'microscope'
  | 'petrology'
  | 'timescale'
  | 'minerals'
  | 'feedback'
  | 'about'
  | 'search'
  | 'close'
  | 'chevron-right'
  | 'home'
  | 'sun'
  | 'moon';

interface IconProps {
  name: IconName;
  className?: string;
}

export default function Icon({ name, className = 'w-5 h-5' }: IconProps) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    focusable: 'false' as const,
    className: `shrink-0 ${className}`,
  };

  switch (name) {
    case 'pyq':
      // Open book with tick
      return (
        <svg {...common}>
          <path d="M2.5 6.5A1.5 1.5 0 0 1 4 5h5a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4a1.5 1.5 0 0 1-1.5-1.5v-9z" />
          <path d="M21.5 11.5v4a1.5 1.5 0 0 1-1.5 1.5h-6a2 2 0 0 0-2 2V8a3 3 0 0 1 3-3h1" />
          <path d="M15.5 6.75l1.75 1.75L21 4.75" />
        </svg>
      );
    case 'quiz':
      // Rounded square with question mark
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M9.5 9.25a2.5 2.5 0 0 1 4.8.95c0 1.4-2.3 1.8-2.3 3.05" />
          <path d="M12 16.75h.01" />
        </svg>
      );
    case 'mock-test':
      // Timer
      return (
        <svg {...common}>
          <circle cx="12" cy="13.5" r="7.5" />
          <path d="M12 13.5V9.5" />
          <path d="M9.5 3h5" />
          <path d="M12 3v3" />
          <path d="M17.5 7.5l1.5-1.5" />
        </svg>
      );
    case 'crystal':
      // Isometric cube with internal {100} mirror plane
      return (
        <svg {...common}>
          <path d="M12 3l7.5 4.25v9L12 20.5l-7.5-4.25v-9L12 3z" />
          <path d="M4.5 7.25L12 11.5l7.5-4.25" />
          <path d="M12 11.5v9" />
          <path d="M8.25 5.12l7.5 4.26v9l-7.5-4.26v-9z" strokeDasharray="2 2" />
        </svg>
      );
    case 'qapf':
      // QAPF ternary triangle with internal division lines
      return (
        <svg {...common}>
          <path d="M12 3.5L21 19.5H3L12 3.5z" />
          <path d="M8.6 9.5h6.8" />
          <path d="M5.25 15.5h13.5" />
          <path d="M10.5 9.5L8.5 19.5" />
          <path d="M13.5 9.5L15.5 19.5" />
        </svg>
      );
    case 'microscope':
      // Optical microscope
      return (
        <svg {...common}>
          <path d="M5 20h14" />
          <path d="M7 15h6" />
          <path d="M10 3v8.5" />
          <path d="M8.5 3h3" />
          <path d="M8.5 11.5h3" />
          <path d="M11 7h2a4.5 4.5 0 0 1 4.5 4.5V20" />
        </svg>
      );
    case 'petrology':
      // Layered rock strata cross-section
      return (
        <svg {...common}>
          <path d="M3 7.5c3-1.75 6 1.75 9 0s6-1.75 9 0" />
          <path d="M3 12c3-1.75 6 1.75 9 0s6-1.75 9 0" />
          <path d="M3 16.5c3-1.75 6 1.75 9 0s6-1.75 9 0" />
          <path d="M3 7.5v9M21 7.5v9" />
        </svg>
      );
    case 'timescale':
      // Stacked chronostratigraphic strata bars
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="4" rx="1" />
          <rect x="4" y="10" width="16" height="4" rx="1" />
          <rect x="4" y="16" width="16" height="4" rx="1" />
          <path d="M9.5 4v4M14.5 10v4M11 16v4" />
        </svg>
      );
    case 'minerals':
      // Faceted gem
      return (
        <svg {...common}>
          <path d="M6.5 4.5h11L21 9.5 12 20 3 9.5l3.5-5z" />
          <path d="M3 9.5h18" />
          <path d="M8.5 9.5L12 20l3.5-10.5" />
          <path d="M6.5 4.5l2 5M17.5 4.5l-2 5" />
        </svg>
      );
    case 'feedback':
      // Flag
      return (
        <svg {...common}>
          <path d="M5 20.5V4.5" />
          <path d="M5 4.5h11.5l-2 4.25 2 4.25H5" />
        </svg>
      );
    case 'about':
      // Info circle
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5" />
          <path d="M12 8h.01" />
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4.2-4.2" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      );
    case 'chevron-right':
      return (
        <svg {...common}>
          <path d="M9 6l6 6-6 6" />
        </svg>
      );
    case 'home':
      return (
        <svg {...common}>
          <path d="M3.5 10.5L12 3.5l8.5 7" />
          <path d="M5.5 9v10.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9" />
          <path d="M9.5 20.5v-6h5v6" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...common}>
          <path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.8 6.8 0 0 0 9.7 9.7z" />
        </svg>
      );
  }
}
