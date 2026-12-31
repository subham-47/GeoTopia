import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  wordmarkClassName?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 'w-7 h-7', text: 'text-lg' },
  md: { icon: 'w-8 h-8', text: 'text-xl' },
  lg: { icon: 'w-8 h-8', text: 'text-2xl' },
} as const;

export default function Logo({
  size = 'lg',
  wordmarkClassName = 'text-[var(--text)]',
  className = '',
}: LogoProps) {
  const { icon, text } = SIZE_MAP[size];
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/geotopia-g6-mark-pyrite.svg"
        alt=""
        aria-hidden="true"
        className={`${icon} object-contain shrink-0 transition-transform duration-200 group-hover:scale-105`}
      />
      <span
        className={`font-display font-bold tracking-wide leading-none ${text} ${wordmarkClassName}`}
      >
        GeoTopia
      </span>
    </span>
  );
}
