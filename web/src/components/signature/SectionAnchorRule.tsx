import React from 'react';

export interface SectionAnchorRuleProps {
  accentWidth?: number;
  accentColor?: string;
  className?: string;
}

/**
 * Full-width hairline divider with a signature 45° chamfered drop on the left anchor.
 */
export const SectionAnchorRule: React.FC<SectionAnchorRuleProps> = ({
  accentWidth = 64,
  accentColor = 'var(--accent)',
  className = '',
}) => {
  const dropEnd = accentWidth + 5;
  return (
    <div className={`w-full h-[6px] ${className}`} aria-hidden="true">
      <svg
        width="100%"
        height="6"
        viewBox="0 0 904 6"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={`M 0 1 H ${accentWidth} L ${dropEnd} 5.5 H 904`}
          stroke="var(--border)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={`M 0 1 H ${accentWidth} L ${dropEnd} 5.5`}
          stroke={accentColor}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};
