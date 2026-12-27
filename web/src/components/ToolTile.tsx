import React from 'react';

export type TileTone = 'blue' | 'sage' | 'sand' | 'mint' | 'lavender';

export interface ToolTileProps {
  tone?: TileTone;
  size?: number;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Monochrome material tile — keeps icons one-colour so semantic status
 * indicators (pass, warn, signal) remain the sole chromatic focal points.
 */
export const ToolTile: React.FC<ToolTileProps> = ({
  size = 36,
  children,
  className = '',
}) => {
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink-muted)] transition-colors ${className}`}
      style={{
        width: size,
        height: size,
      }}
    >
      {children}
    </div>
  );
};
