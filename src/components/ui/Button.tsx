/* ============================================================
 * BUTTON COMPONENT
 * One filled primary per page (F4), eight states, 44-52px height
 * ============================================================ */

'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: ReactNode;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

const variantStyles = {
  primary: 'bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] focus:bg-[var(--color-accent-hover)] active:bg-[var(--color-accent-hover)]',
  secondary: 'bg-[var(--color-paper-2)] text-[var(--color-ink)] border border-[var(--color-rule)] hover:bg-[var(--color-paper-3)] focus:bg-[var(--color-paper-3)]',
  outline: 'bg-transparent text-[var(--color-ink)] border-2 border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper-1)] focus:bg-[var(--color-ink)] focus:text-[var(--color-paper-1)]',
  ghost: 'bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-paper-2)] focus:bg-[var(--color-paper-2)]',
  link: 'bg-transparent text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] underline-offset-2 hover:underline',
};

const sizeStyles = {
  sm: 'h-10 px-4 text-sm gap-2',
  md: 'h-12 px-6 text-base gap-2.5',
  lg: 'h-14 px-8 text-lg gap-3',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      children,
      icon,
      iconPosition = 'left',
      fullWidth = false,
      className,
      disabled,
      'aria-label': ariaLabel,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type="button"
        disabled={isDisabled}
        aria-label={ariaLabel}
        aria-busy={loading}
        aria-disabled={isDisabled}
        className={cn(
          'inline-flex items-center justify-center font-medium rounded-[var(--radius-md)]',
          'transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)]',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)]',
          'disabled:opacity-55 disabled:cursor-not-allowed',
          'select-none',
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {loading ? (
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : icon && iconPosition === 'left' ? (
          <span aria-hidden="true">{icon}</span>
        ) : null}
        <span>{children}</span>
        {icon && iconPosition === 'right' && !loading && (
          <span aria-hidden="true">{icon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

/* ============================================================
 * BUTTON GROUP — For aligned buttons (F4)
 * ============================================================ */

export interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
  aligned?: boolean;
}

export function ButtonGroup({ children, className, aligned = false }: ButtonGroupProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3 flex-wrap',
        aligned && 'w-full',
        className
      )}
      role="group"
    >
      {children}
    </div>
  );
}