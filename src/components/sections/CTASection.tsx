/* ============================================================
 * CTA SECTION
 * Band composition (layout.md §5.10): change of paper, edge to edge
 * Container inside, holds the job's action
 * ============================================================ */

import { cn } from '@/lib/utils';

interface CTASectionProps {
  headline: string;
  description?: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  variant?: 'navy' | 'accent' | 'paper-2' | 'paper-3';
  className?: string;
  backgroundImage?: string;
}

const variantClasses = {
  navy: 'bg-[var(--color-navy)] text-[var(--color-navy-ink)]',
  accent: 'bg-[var(--color-accent)] text-[var(--color-accent-ink)]',
  'paper-2': 'bg-[var(--color-paper-2)] text-[var(--color-ink)]',
  'paper-3': 'bg-[var(--color-paper-3)] text-[var(--color-ink)]',
};

const buttonVariants = {
  navy: { primary: 'secondary', secondary: 'outline' } as const,
  accent: { primary: 'primary', secondary: 'secondary' } as const,
  'paper-2': { primary: 'primary', secondary: 'secondary' } as const,
  'paper-3': { primary: 'primary', secondary: 'secondary' } as const,
};

// Pre-computed class strings to avoid Turbopack parsing issues with CSS custom properties in template literals
const linkClassMap: Record<string, string> = {
  'navy-primary': 'inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none bg-[var(--color-paper-2)] text-[var(--color-ink)] border border-[var(--color-rule)] hover:bg-[var(--color-paper-3)]',
  'navy-secondary': 'inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none bg-transparent text-[var(--color-navy-ink)] border-2 border-[var(--color-navy-ink)] hover:bg-[var(--color-navy-ink)] hover:text-[var(--color-navy)]',
  'navy-outline': 'inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none bg-transparent text-[var(--color-navy-ink)] border-2 border-[var(--color-navy-ink)] hover:bg-[var(--color-navy-ink)] hover:text-[var(--color-navy)]',
  'accent-primary': 'inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]',
  'accent-secondary': 'inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none bg-[var(--color-paper-2)] text-[var(--color-ink)] border border-[var(--color-rule)] hover:bg-[var(--color-paper-3)]',
  'paper-2-primary': 'inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]',
  'paper-2-secondary': 'inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none bg-[var(--color-paper-2)] text-[var(--color-ink)] border border-[var(--color-rule)] hover:bg-[var(--color-paper-3)]',
  'paper-3-primary': 'inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)]',
  'paper-3-secondary': 'inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none bg-[var(--color-paper-2)] text-[var(--color-ink)] border border-[var(--color-rule)] hover:bg-[var(--color-paper-3)]',
};

function getLinkClass(variant: string, buttonVariant: string): string {
  const key = `${variant}-${buttonVariant}`;
  return linkClassMap[key] || linkClassMap[`${variant}-primary`] || '';
}

export function CTASection({
  headline,
  description,
  primaryCTA,
  secondaryCTA,
  variant = 'navy',
  className,
  backgroundImage,
}: CTASectionProps) {
  const buttons = buttonVariants[variant];

  return (
    <section
      className={cn(
        'relative overflow-hidden py-[var(--section-gap-l)]',
        variantClasses[variant],
        className
      )}
      aria-labelledby="cta-heading"
    >
      {backgroundImage && (
        <div className="absolute inset-0 -z-10 opacity-5" aria-hidden="true">
          <img src={backgroundImage} alt="" className="w-full h-full object-cover" />
        </div>
      )>

      <div className="container">
        <div className="grid lg:grid-cols-12 gap-[var(--space-2xl)] items-center">
          <div className="lg:col-span-7">
            <h2 id="cta-heading" className="text-[var(--text-section)] font-bold tracking-tight mb-4">
              {headline}
            </h2>
            {description && (
              <p className="text-[var(--text-lead)] opacity-90 max-w-[50ch] leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3 justify-end lg:justify-start">
            <a href={primaryCTA.href} className={getLinkClass(variant, buttons.primary)}>
              {primaryCTA.label}
            </a>
            {secondaryCTA && (
              <a href={secondaryCTA.href} className={getLinkClass(variant, buttons.secondary)}>
                {secondaryCTA.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}