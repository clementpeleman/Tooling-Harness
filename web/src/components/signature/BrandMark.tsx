import React from 'react';

export interface BrandMarkProps {
  size?: number;
  variant?: 'spine' | 'surface';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 24,
  variant = 'spine',
  className = '',
}) => {
  const bg = variant === 'spine' ? '#2563EB' : 'var(--accent)';
  const bar = '#FFFFFF';
  const subBar = variant === 'spine' ? '#93C5FD' : '#BFDBFE';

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
      <rect x="1" y="1" width="22" height="22" rx="6" fill={bg} />
      <rect x="6" y="6.5" width="12" height="2.6" rx="1.3" fill={bar} />
      <rect x="10.7" y="9.1" width="2.6" height="8.4" rx="1.3" fill={bar} />
      <rect x="6" y="14.9" width="3.2" height="2.6" rx="1.3" fill={subBar} />
    </svg>
  );
};
