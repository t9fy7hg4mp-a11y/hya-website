/* ============================================================
 * PROGRAMMES DIRECTORY PAGE
 * Visual index of all 7 programmes with cards linking to detail pages
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProgrammeCards } from '@/components/sections/ProgrammeCards';
import { CTASection } from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Our Programmes',
  description: 'Explore Hannah Youth Ambassadors\' seven interconnected programmes: educational support, afterschool programme, psychosocial support, grief counselling, mentorship, life skills, and youth empowerment.',
};

const programmes = [
  {
    title: 'Educational Support',
    description: 'Academic assistance, learning development, educational enrichment and learner support aligned with CAPS curriculum.',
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

export default function ProgrammesPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Our Programmes
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Seven interconnected programmes addressing the holistic needs of young people in Gugulethu.
          </p>
        </div>
      </section>

      {/* PROGRAMME CARDS */}
      <ProgrammeCards
        title="Our Programmes"
        subtitle="Each programme is designed to address specific needs while contributing to the holistic development of every young person we serve."
        showAll={false}
      />

      {/* AFTERSCHOOL PROGRAMME HIGHLIGHT */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-3)]" aria-labelledby="flagship-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <span className="text-[var(--text-sm)] font-medium text-[var(--color-accent)] uppercase tracking-[0.05em] mb-4 block">Flagship Programme</span>
            <h2 id="flagship-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              HYA Afterschool Programme
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Our flagship programme at Mkhanyiseli Primary School, Gugulethu — providing comprehensive afterschool support including academic tutoring, mentorship, life skills workshops and leadership development.
            </p>
          </header>

          <div className="grid lg:grid-cols-12 gap-[var(--space-2xl)] items-center">
            <div className="lg:col-span-7">
              <div className="prose prose-invert max-w-none text-[var(--color-ink-muted)] leading-relaxed space-y-4">
                <p>
                  The Hannah Youth Ambassadors Afterschool Programme aims to empower learners through targeted interventions that promote academic excellence, leadership skills and personal development.
                </p>
                <p>
                  Operating at Mkhanyiseli Primary School in Gugulethu, the programme provides a safe, structured environment where learners receive homework support, supplementary tuition in mathematics and literacy, mentorship from trained volunteers, and access to life skills workshops.
                </p>
                <p>
                  The programme runs during school terms, Monday to Friday, from 14:00 to 17:00, with extended activities during school holidays.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] bg-[var(--color-paper-2)] rounded-[var(--radius-xl)] relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-[var(--color-neutral-3)]">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 17" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="/programmes/afterschool"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-accent)] text-[var(--color-accent-ink)] font-medium rounded-[var(--radius-md)] hover:bg-[var(--color-accent-hover)] transition-colors"
            >
              View Full Programme Details
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Interested in partnering with our programmes?"
        description="We welcome partnerships with schools, businesses, foundations and community organisations to expand our reach and deepen our impact."
        primaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        secondaryCTA={{ label: 'Get Involved', href: '/get-involved' }}
        variant="navy"
      />
    </MainLayout>
  );
}