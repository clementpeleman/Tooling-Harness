import React from 'react';

/**
 * Left-edge 2.5px beveled indicator for the active sidebar navigation item.
 */
export const MeridianNavBar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="3"
    height="21"
    viewBox="0 0 3 21"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 ${className}`}
    aria-hidden="true"
  >
    <path d="M 0 0 H 0.5 L 3 2.5 V 21 H 0 V 0 Z" fill="var(--accent)" />
  </svg>
);
