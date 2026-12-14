/* ============================================================
 * IMPACT SECTION
 * Figures composition (layout.md §5.7): 3-4 real numbers at display-s
 * Placeholder message until verified data exists (gate 46a)
 * ============================================================ */

import { cn } from '@/lib/utils';

interface ImpactMetric {
  label: string;
  value: string;
  suffix?: string;
  description?: string;
}

const placeholderMetrics: ImpactMetric[] = [
  { label: 'Learners Supported', value: '—', description: 'Data being collected' },
  { label: 'Volunteers Involved', value: '—', description: 'Data being collected' },
  { label: 'Mentorship Sessions', value: '—', description: 'Data being collected' },
  { label: 'Programme Activities', value: '—', description: 'Data being collected' },
];

interface ImpactSectionProps {
  className?: string;
  title?: string;
  subtitle?: string;
  metrics?: ImpactMetric[];
  showPlaceholder?: boolean;
}

export function ImpactSection({
  className,
  title = 'Our Impact',
  subtitle = 'Our impact journey is growing. Programme results will be shared as verified data becomes available.',
  metrics,
  showPlaceholder = true,
}: ImpactSectionProps) {
  const displayMetrics = metrics || (showPlaceholder ? placeholderMetrics : []);

  return (
    <section
      className={cn('py-[var(--section-gap)]', className)}
      aria-labelledby="impact-heading"
    >
      <div className="container">
        <header className="max-w-2xl mb-16">
          <h2 id="impact-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
            {title}
          </h2>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
            {subtitle}
          </p>
        </header>

        {displayMetrics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" role="list" aria-label="Impact metrics">
            {displayMetrics.map((metric, index) => (
              <article
                key={metric.label}
                className="text-center p-6 bg-[var(--color-paper-2)] rounded-[var(--radius-xl)]"
                role="listitem"
              >
                <dl className="space-y-2">
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className="text-[var(--text-display-s)] font-extrabold tracking-tight text-[var(--color-ink)] tabular-nums">
                    {metric.value}
                    {metric.suffix && <span className="text-[var(--text-title)] font-medium text-[var(--color-ink-muted)] ml-1">{metric.suffix}</span>}
                  </dd>
                  <dd className="text-[var(--text-sm)] font-medium text-[var(--color-ink-muted)] uppercase tracking-[0.02em]">
                    {metric.label}
                  </dd>
                  {metric.description && (
                    <dd className="text-[var(--text-xs)] text-[var(--color-neutral-3)]">
                      {metric.description}
                    </dd>
                  )}
                </dl>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[var(--color-paper-2)] rounded-[var(--radius-xl)]">
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-xl mx-auto leading-relaxed">
              {subtitle}
            </p>
          </div>
        )}

        <div className="mt-12 text-center">
          <a
            href="/impact"
            className="text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] flex items-center justify-center gap-1"
          >
            View full impact report
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}