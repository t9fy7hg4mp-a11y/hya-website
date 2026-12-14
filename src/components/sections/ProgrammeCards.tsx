/* ============================================================
 * PROGRAMME CARDS SECTION
 * Grid composition (layout.md §5.3): 3-4 items across, equal heights
 * Each with icon, description, link
 * ============================================================ */

import { cn } from '@/lib/utils';
import { ProgrammeCard } from '@/components/ui/Card';

interface Programme {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  slug: string;
  featured?: boolean;
}

const programmes: Programme[] = [
  {
    title: 'Educational Support',
    description: 'Academic assistance, learning development and educational enrichment for learners who need extra support.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    href: '/programmes/educational-support',
    slug: 'educational-support',
  },
  {
    title: 'Afterschool Programme',
    description: 'Our flagship programme at Mkhanyiseli Primary School, Gugulethu — academic support, mentorship and leadership development.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8" />
        <path d="M3 18h18" />
        <path d="M9 4v14" />
        <path d="M15 4v14" />
      </svg>
    ),
    href: '/programmes/afterschool',
    slug: 'afterschool',
    featured: true,
  },
  {
    title: 'Psychosocial Support',
    description: 'Emotional well-being support and age-appropriate care for children and young people facing life challenges.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 1.5-1.5-1-2.74-1.5-4.5-1.5A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
    href: '/programmes/psychosocial-support',
    slug: 'psychosocial-support',
  },
  {
    title: 'Grief & Bereavement Support',
    description: 'Compassionate, age-appropriate support for children and young people experiencing loss and grief.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    href: '/programmes/grief-support',
    slug: 'grief-support',
  },
  {
    title: 'Mentorship',
    description: 'Personal guidance, positive role models, leadership and personal growth through one-on-one mentoring relationships.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    href: '/programmes/mentorship',
    slug: 'mentorship',
  },
  {
    title: 'Life Skills Development',
    description: 'Communication, decision-making, self-confidence, resilience and responsible citizenship training.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    href: '/programmes/life-skills',
    slug: 'life-skills',
  },
  {
    title: 'Youth Empowerment',
    description: 'Leadership, community participation and opportunities for young people to become agents of positive change.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    href: '/programmes/youth-empowerment',
    slug: 'youth-empowerment',
  },
];

interface ProgrammeCardsProps {
  className?: string;
  title?: string;
  subtitle?: string;
  showAll?: boolean;
}

export function ProgrammeCards({ className, title = 'Our Programmes', subtitle, showAll = true }: ProgrammeCardsProps) {
  return (
    <section
      className={cn('py-[var(--section-gap)]', className)}
      aria-labelledby="programmes-heading"
    >
      <div className="container">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <h2 id="programmes-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
          {showAll && (
            <a
              href="/programmes"
              className="text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] flex items-center gap-1 mt-4 md:mt-0"
            >
              View all programmes
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          )}
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programmes.map((programme) => (
            <ProgrammeCard
              key={programme.slug}
              {...programme}
            />
          ))}
        </div>
      </div>
    </section>
  );
}