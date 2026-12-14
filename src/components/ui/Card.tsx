/* ============================================================
 * CARD COMPONENT
 * No card in card (gate 4), border OR shadow not both (F24)
 * Surface ladder: whitespace → hairline → tinted well → card
 * ============================================================ */

'use client';

import { type ReactNode, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'elevated' | 'outlined' | 'tinted';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hover?: boolean;
  className?: string;
  as?: 'article' | 'div' | 'section';
  'aria-labelledby'?: string;
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-10',
};

const variantStyles = {
  default: 'bg-[var(--color-paper-1)] border border-[var(--color-rule)]',
  elevated: 'bg-[var(--color-paper-1)] shadow-[var(--shadow-md)]',
  outlined: 'bg-transparent border-2 border-[var(--color-rule)]',
  tinted: 'bg-[var(--color-paper-2)]',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      variant = 'default',
      padding = 'md',
      hover = false,
      className,
      as: Component = 'article',
      'aria-labelledby': ariaLabelledby,
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(
          'rounded-[var(--radius-xl)]',
          'transition-all duration-[var(--dur-short)] ease-[var(--ease-out)]',
          variantStyles[variant],
          paddingStyles[padding],
          hover && 'hover:shadow-[var(--shadow-lg)] hover:-translate-y-1',
          className
        )}
        aria-labelledby={ariaLabelledby}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Card.displayName = 'Card';

/* ============================================================
 * CARD COMPOSITION HELPERS
 * ============================================================ */

export interface CardHeaderProps {
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}

export function CardHeader({ children, className, action }: CardHeaderProps) {
  return (
    <header className={cn('flex items-start justify-between gap-4 mb-4', className)}>
      <div>{children}</div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}

export interface CardTitleProps {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  size?: 'section' | 'title' | 'lead';
}

export function CardTitle({
  children,
  className,
  as: Component = 'h3',
  size = 'title',
}: CardTitleProps) {
  const sizeClasses = {
    section: 'text-[var(--text-section)] font-bold tracking-tight',
    title: 'text-[var(--text-title)] font-semibold tracking-normal',
    lead: 'text-[var(--text-lead)] font-medium tracking-normal',
  };

  return (
    <Component className={cn(sizeClasses[size], className)}>
      {children}
    </Component>
  );
}

export interface CardDescriptionProps {
  children: ReactNode;
  className?: string;
}

export function CardDescription({ children, className }: CardDescriptionProps) {
  return (
    <p className={cn('text-[var(--text-sm)] text-[var(--color-ink-muted)] mt-1', className)}>
      {children}
    </p>
  );
}

export interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={cn(className)}>{children}</div>;
}

export interface CardFooterProps {
  children: ReactNode;
  className?: string;
  divided?: boolean;
}

export function CardFooter({ children, className, divided = true }: CardFooterProps) {
  return (
    <footer
      className={cn(
        'flex items-center gap-4 mt-6',
        divided && 'border-t border-[var(--color-rule)] pt-4',
        className
      )}
    >
      {children}
    </footer>
  );
}

/* ============================================================
 * PROGRAMME CARD — Specialised for programme listings
 * ============================================================ */

export interface ProgrammeCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  href: string;
  slug: string;
  featured?: boolean;
  className?: string;
}

export function ProgrammeCard({
  title,
  description,
  icon,
  href,
  slug,
  featured = false,
  className,
}: ProgrammeCardProps) {
  return (
    <Card
      variant={featured ? 'elevated' : 'default'}
      padding="lg"
      hover={!featured}
      className={cn(
        'flex flex-col h-full',
        featured && 'ring-2 ring-[var(--color-accent)]',
        className
      )}
      as="article"
      aria-labelledby={`${slug}-title`}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-paper-2)] text-[var(--color-accent)]">
        {icon}
      </div>
      <CardTitle id={`${slug}-title`} size="title" as="h3" className="mb-2">
        {title}
      </CardTitle>
      <CardDescription className="flex-1">{description}</CardDescription>
      <CardFooter divided={false}>
        <span className="text-sm font-medium text-[var(--color-accent)] flex items-center gap-1">
          Learn more
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </CardFooter>
    </Card>
  );
}