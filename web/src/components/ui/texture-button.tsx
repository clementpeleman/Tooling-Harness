import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariantsOuter = cva(
  'inline-flex bg-origin-border transition-[opacity,transform,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:pointer-events-none disabled:opacity-55',
  {
    variants: {
      variant: {
        primary:
          'border border-[var(--accent-hover)] bg-[var(--accent)] p-[1px] shadow-[0_1px_2px_rgba(12,21,38,0.18)]',
        accent:
          'border border-[var(--accent-border)] bg-[var(--accent-soft)] p-[1px]',
        destructive:
          'border border-[var(--signal-border)] bg-[var(--signal-soft)] p-[1px]',
        secondary:
          'border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-[1px]',
        minimal:
          'border border-[var(--border)] bg-[var(--bg-surface)] p-[1px]',
      },
      size: {
        sm: 'rounded-[8px]',
        default: 'rounded-[10px]',
        lg: 'rounded-[10px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

const innerDivVariants = cva(
  'flex h-full w-full items-center justify-center gap-2 font-semibold whitespace-nowrap transition-colors duration-150',
  {
    variants: {
      variant: {
        primary:
          'bg-[var(--accent)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-[var(--accent-hover)]',
        accent:
          'bg-[var(--accent-soft)] text-[var(--accent-ink)] hover:bg-[var(--bg-active)]',
        destructive:
          'bg-[var(--signal-soft)] text-[var(--signal)] hover:opacity-90',
        secondary:
          'bg-[var(--bg-surface)] text-[var(--ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-[var(--bg-subtle)]',
        minimal:
          'bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]',
      },
      size: {
        sm: 'rounded-[7px] px-3 py-1.5 text-[12px]',
        default: 'rounded-[9px] px-4 py-2 text-[13px]',
        lg: 'rounded-[9px] px-5 py-2.5 text-[13px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface TextureButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'destructive' | 'minimal';
  size?: 'default' | 'sm' | 'lg';
  asChild?: boolean;
}

const TextureButton = React.forwardRef<HTMLButtonElement, TextureButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'default',
      asChild = false,
      className,
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <Comp
        type={asChild ? undefined : type}
        disabled={disabled}
        className={cn(
          buttonVariantsOuter({ variant, size }),
          disabled ? 'cursor-not-allowed' : 'cursor-pointer',
          className
        )}
        ref={ref}
        {...props}
      >
        <span className={cn(innerDivVariants({ variant, size }))}>
          {children}
        </span>
      </Comp>
    );
  }
);

TextureButton.displayName = 'TextureButton';

export { TextureButton };
