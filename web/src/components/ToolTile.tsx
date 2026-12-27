import React from 'react';

export type TileTone = 'blue' | 'sage' | 'sand' | 'mint' | 'lavender';

export interface ToolTileProps {
  tone: TileTone;
  size?: number;
  children?: React.ReactNode;
  className?: string;
}

const TONE_MAP: Record<TileTone, { bg: string; border: string; ink: string }> = {
  blue: {
    bg: 'var(--tile-blue-bg)',
    border: 'var(--tile-blue-border)',
    ink: 'var(--tile-blue-ink)',
  },
  sage: {
    bg: 'var(--tile-sage-bg)',
    border: 'var(--tile-sage-border)',
    ink: 'var(--tile-sage-ink)',
  },
  sand: {
    bg: 'var(--tile-sand-bg)',
    border: 'var(--tile-sand-border)',
    ink: 'var(--tile-sand-ink)',
  },
  mint: {
    bg: 'var(--tile-mint-bg)',
    border: 'var(--tile-mint-border)',
    ink: 'var(--tile-mint-ink)',
  },
  lavender: {
    bg: 'var(--tile-lavender-bg)',
    border: 'var(--tile-lavender-border)',
    ink: 'var(--tile-lavender-ink)',
  },
};

export const ToolTile: React.FC<ToolTileProps> = ({
  tone,
  size = 38,
  children,
  className = '',
}) => {
  const palette = TONE_MAP[tone];
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-[10px] border ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: palette.bg,
        borderColor: palette.border,
        color: palette.ink,
      }}
    >
      {children}
    </div>
  );
};
