/* ============================================================
 * VALUE CARDS SECTION
 * Five core values with icons, no eyebrow labels (gate 54)
 * Grid or Rows composition (layout.md §5)
 * ============================================================ */

import { cn } from '@/lib/utils';
import { Card, CardTitle, CardDescription } from '@/components/ui/Card';

interface Value {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const values: Value[] = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 1.5-1.5-1-2.74-1.5-4.5-1.5A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
    title: 'Empathy',
    description: 'Understanding and responding to the needs of others with compassion.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: 'Transparency',
    description: 'Being honest, open and accountable in everything we do.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: 'Innovation',
    description: 'Developing creative and practical solutions to community challenges.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M9 12l2 2 4-4" />
        <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
      </svg>
    ),
    title: 'Accountability',
    description: 'Taking responsibility for our actions, decisions and commitments.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: 'Integrity',
    description: 'Upholding honesty, professionalism and ethical conduct.',
  },
];

interface ValueCardsProps {
  className?: string;
  title?: string;
  subtitle?: string;
}

export function ValueCards({ className, title = 'Our Core Values', subtitle }: ValueCardsProps) {
  return (
    <section
      className={cn('py-[var(--section-gap)]', className)}
      aria-labelledby="values-heading"
    >
      <div className="container">
        <header className="mb-16 max-w-2xl">
          <h2 id="values-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              {subtitle}
            </p>
          )}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {values.map((value, index) => (
            <Card
              key={value.title}
              variant="tinted"
              padding="lg"
              hover
              className="h-full flex flex-col"
              as="article"
              aria-labelledby={`value-${index}-title`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-paper-1)] text-[var(--color-accent)] mb-4">
                {value.icon}
              </div>
              <CardTitle id={`value-${index}-title`} size="title" as="h3" className="mb-2">
                {value.title}
              </CardTitle>
              <CardDescription className="flex-1">
                {value.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}