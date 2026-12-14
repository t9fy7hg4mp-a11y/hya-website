/* ============================================================
 * MAIN LAYOUT WRAPPER
 * Provides consistent header, main, footer structure
 * Handles scroll padding for sticky nav (craft.md §3)
 * ============================================================ */

'use client';

import { type ReactNode } from 'react';
import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/layout/Footer';
import { cn } from '@/lib/utils';

interface MainLayoutProps {
  children: ReactNode;
  className?: string;
}

export function MainLayout({ children, className }: MainLayoutProps) {
  return (
    <div className={className}>
      <Header />
      <main
        id="main-content"
        className="pt-[72px] min-h-screen"
        role="main"
        tabIndex={-1}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================
 * PAGE LAYOUT — For consistent page structure
 * ============================================================ */

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PageLayout({ children, className }: PageLayoutProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

/* ============================================================
 * SECTION WRAPPER — Consistent section spacing (layout.md §3)
 * ============================================================ */

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  'aria-labelledby'?: string;
  size?: 's' | 'default' | 'l';
  background?: 'paper-1' | 'paper-2' | 'paper-3' | 'navy' | 'accent';
}

const sizeClasses = {
  s: 'py-[var(--section-gap-s)]',
  default: 'py-[var(--section-gap)]',
  l: 'py-[var(--section-gap-l)]',
};

const backgroundClasses = {
  'paper-1': 'bg-[var(--color-paper-1)]',
  'paper-2': 'bg-[var(--color-paper-2)]',
  'paper-3': 'bg-[var(--color-paper-3)]',
  navy: 'bg-[var(--color-navy)] text-[var(--color-navy-ink)]',
  accent: 'bg-[var(--color-accent)] text-[var(--color-accent-ink)]',
};

export function Section({
  children,
  className,
  id,
  'aria-labelledby': ariaLabelledby,
  size = 'default',
  background = 'paper-1',
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn(
        sizeClasses[size],
        backgroundClasses[background],
        className
      )}
    >
      <div className="container">{children}</div>
    </section>
  );
}

/* ============================================================
 * CONTAINER — Capped at 1440px, centered (layout.md §1)
 * ============================================================ */

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'full' | 'default' | 'narrow';
}

const containerSizes = {
  full: 'max-w-full',
  default: 'max-w-[1440px]',
  narrow: 'max-w-[960px]',
};

export function Container({ children, className, size = 'default' }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto px-[var(--gutter)] w-full',
        containerSizes[size],
        className
      )}
    >
      {children}
    </div>
  );
}

/* ============================================================
 * GRID — 12-column grid with 32px gap (layout.md §1)
 * ============================================================ */

interface GridProps {
  children: ReactNode;
  className?: string;
  columns?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

const columnClasses = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
  12: 'grid-cols-12',
};

const gapClasses = {
  sm: 'gap-4',
  md: 'gap-6',
  lg: 'gap-8',
  xl: 'gap-[var(--gap-columns)]',
  '2xl': 'gap-[var(--space-2xl)]',
};

export function Grid({
  children,
  className,
  columns = 3,
  gap = 'xl',
}: GridProps) {
  return (
    <div
      className={cn(
        'grid',
        columnClasses[columns],
        gapClasses[gap],
        className
      )}
    >
      {children}
    </div>
  );
}