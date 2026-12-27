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
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.8 6C7.082 6 6.5 6.582 6.5 7.3V16.7C6.5 17.418 7.082 18 7.8 18C8.518 18 9.1 17.418 9.1 16.7V14.2H13.05C15.7 14.2 17.65 12.45 17.65 10.1C17.65 7.75 15.7 6 13.05 6H7.8ZM9.1 8.5H12.9C14.2 8.5 15.05 9.18 15.05 10.1C15.05 11.02 14.2 11.7 12.9 11.7H9.1V8.5Z"
        fill={bar}
      />
      <rect x="14.25" y="15.4" width="3.4" height="2.6" rx="1.3" fill={subBar} />
    </svg>
  );
};
