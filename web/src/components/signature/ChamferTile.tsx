import React from 'react';

export type ChamferTone = 'blue' | 'sage' | 'sand' | 'mint' | 'lavender';

export interface ChamferTileProps {
  tone: ChamferTone;
  size?: number;
  cut?: number;
  radius?: number;
  children?: React.ReactNode;
  className?: string;
}

const TONE_VARS: Record<ChamferTone, { bg: string; edge: string; ink: string }> = {
  blue: {
    bg: 'var(--tile-blue-bg)',
    edge: 'var(--tile-blue-edge)',
    ink: 'var(--tile-blue-ink)',
  },
  sage: {
    bg: 'var(--tile-sage-bg)',
    edge: 'var(--tile-sage-edge)',
    ink: 'var(--tile-sage-ink)',
  },
  sand: {
    bg: 'var(--tile-sand-bg)',
    edge: 'var(--tile-sand-edge)',
    ink: 'var(--tile-sand-ink)',
  },
  mint: {
    bg: 'var(--tile-mint-bg)',
    edge: 'var(--tile-mint-edge)',
    ink: 'var(--tile-mint-ink)',
  },
  lavender: {
    bg: 'var(--tile-lavender-bg)',
    edge: 'var(--tile-lavender-edge)',
    ink: 'var(--tile-lavender-ink)',
  },
};

/**
 * Signature 45° chamfered tool symbol tile.
 * Restraint rule: use exclusively for tool tiles and page symbol tiles, never generic buttons or inputs.
 */
export const ChamferTile: React.FC<ChamferTileProps> = ({
  tone,
  size = 40,
  cut,
  radius = 5,
  children,
  className = '',
}) => {
  const c = cut ?? Math.round(size * 0.225);
  const r = radius;
  const s = size;
  const colors = TONE_VARS[tone];
  const path = `M ${r} 0 H ${s - c} L ${s} ${c} V ${s - r} Q ${s} ${s} ${s - r} ${s} H ${r} Q 0 ${s} 0 ${s - r} V ${r} Q 0 0 ${r} 0 Z`;

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: s, height: s, color: colors.ink }}
    >
      <svg
        width={s}
        height={s}
        viewBox={`0 0 ${s} ${s}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0"
        aria-hidden="true"
      >
        <path d={path} fill={colors.bg} />
        <path
          d={`M ${s - c} 0.6 L ${s - 0.6} ${c}`}
          stroke={colors.edge}
          strokeWidth={1.25}
          strokeLinecap="square"
        />
      </svg>
      <div className="relative z-10 flex items-center justify-center">{children}</div>
    </div>
  );
};
