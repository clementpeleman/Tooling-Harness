import { motion } from 'motion/react';

import { cn } from '@/lib/utils';

export interface SegmentedTabItem<T extends string = string> {
  id: T;
  label: string;
  count?: number;
  tone?: 'default' | 'accent' | 'signal';
}

interface DirectionAwareTabsProps<T extends string = string> {
  tabs: ReadonlyArray<SegmentedTabItem<T>>;
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  className?: string;
}

export function DirectionAwareTabs<T extends string = string>({
  tabs,
  value,
  onChange,
  layoutId,
  className,
}: DirectionAwareTabsProps<T>) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex flex-wrap items-center gap-0.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-subtle)] p-1',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === value;
        const activeTextClass =
          tab.tone === 'signal'
            ? 'text-[var(--signal)]'
            : tab.tone === 'accent'
              ? 'text-[var(--accent-ink)]'
              : 'text-[var(--ink)]';

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative inline-flex items-center gap-1.5 rounded-[7px] px-3 py-1.5 text-[12px] transition-colors whitespace-nowrap cursor-pointer',
              isActive
                ? cn('font-semibold', activeTextClass)
                : 'font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]'
            )}
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[0_1px_2px_rgba(15,23,42,0.06)]"
                transition={{ type: 'spring', bounce: 0.14, duration: 0.32 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span className="relative z-10 font-mono text-[11px] text-[var(--ink-faint)] tabular-nums">
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
