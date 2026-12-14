/* ============================================================
 * GET INVOLVED PAGE
 * Server component with metadata, imports client form
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { CTASection } from '@/components/sections/CTASection';
import { VolunteerForm } from './VolunteerForm';

export const metadata: Metadata = {
  title: 'Get Involved',
  description: 'Join Hannah Youth Ambassadors as a volunteer, mentor, or supporter. Help empower young people in Gugulethu, Cape Town.',
};

const involvementOptions = [
  {
    title: 'Become a Volunteer',
    description: 'Contribute your time and energy directly to our programmes. From homework support to event coordination, every hour makes a difference.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    href: '#volunteer',
    featured: true,
  },
  {
    title: 'Become a Mentor',
    description: 'Build a consistent, supportive relationship with a young person. Minimum 12-month commitment with full training and ongoing support.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    href: '/get-involved?mentor=true',
  },
  {
    title: 'Support a Programme',
    description: 'Adopt a specific programme — educational support, psychosocial care, grief counselling, or youth empowerment — and see direct impact.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 1.5-1.5-1-2.74-1.5-4.5-1.5A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
    href: '/programmes',
  },
  {
    title: 'Participate in Community Activities',
    description: 'Join community clean-ups, awareness campaigns, youth leadership events, and intergenerational dialogues in Gugulethu.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    href: '/news',
  },
  {
    title: 'Share Professional Skills',
    description: 'Offer pro bono expertise in finance, law, marketing, IT, HR, monitoring & evaluation, or organisational development.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    href: '/contact',
  },
];

export default function GetInvolvedPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Get Involved
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Your time, skills, and passion can help transform young lives in Gugulethu.
          </p>
        </div>
      </section>

      {/* HOW TO GET INVOLVED */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="options-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="options-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Ways to Get Involved
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Choose the path that fits your skills, availability, and passion.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {involvementOptions.map((option) => (
              <article
                key={option.title}
                className={`bg-[var(--color-paper-2)] rounded-[var(--radius-xl)] p-6 border ${
                  option.featured ? 'border-[var(--color-accent)] ring-2 ring-[var(--color-accent)]/20' : 'border-[var(--color-rule)]'
                }`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-paper-1)] text-[var(--color-accent)] mb-4">
                  {option.icon}
                </div>
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-2">{option.title}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed mb-4">{option.description}</p>
                <a
                  href={option.href}
                  className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
                >
                  Learn more
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEER APPLICATION FORM */}
      <section id="volunteer" className="py-[var(--section-gap)] bg-[var(--color-paper-3)]" aria-labelledby="volunteer-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="volunteer-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Volunteer Application
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Complete the form below to apply as a volunteer. We will review your application and be in touch within 5 working days.
            </p>
          </header>

          <div className="max-w-3xl mx-auto">
            <VolunteerForm />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Not ready to volunteer yet?"
        description="Stay connected with our work. Sign up for updates, follow our social media, or reach out with questions."
        primaryCTA={{ label: 'Contact Us', href: '/contact' }}
        secondaryCTA={{ label: 'Follow Our Work', href: '/news' }}
        variant="navy"
      />
    </MainLayout>
  );
}