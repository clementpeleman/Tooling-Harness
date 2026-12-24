import React from 'react';

export interface BrandMarkProps {
  size?: number;
  variant?: 'auto' | 'dark' | 'light';
  className?: string;
}

/**
 * Variant A (De Index-snede) — Name-agnostic brand mark.
 * Combines a 45° top-right chamfer with a parallel 45° stepped meridian line.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 20,
  variant = 'auto',
  className = '',
}) => {
  const fill =
    variant === 'dark'
      ? '#14171F'
      : variant === 'light'
        ? '#FCFCFD'
        : 'var(--mark-bg)';
  const stroke =
    variant === 'dark'
      ? '#FCFCFD'
      : variant === 'light'
        ? '#14171F'
        : 'var(--mark-fg)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 1H15.5L23 8.5V21C23 22.1046 22.1046 23 21 23H3C1.89543 23 1 22.1046 1 21V3C1 1.89543 1.89543 1 3 1Z"
        fill={fill}
      />
      <path
        d="M10 5.5V10.4L14 14.4V18.5"
        stroke={stroke}
        strokeWidth={size <= 18 ? 2.1 : 1.9}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
};
