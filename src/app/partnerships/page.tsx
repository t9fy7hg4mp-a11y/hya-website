/* ============================================================
 * PARTNERSHIPS PAGE
 * Server component with metadata, imports client form
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { CTASection } from '@/components/sections/CTASection';
import { PartnershipForm } from './PartnershipForm';

export const metadata: Metadata = {
  title: 'Partner With Us',
  description: 'Partner with Hannah Youth Ambassadors to create lasting change for young people in Gugulethu. Corporate sponsorship, programme funding, educational partnerships, and more.',
};

const whyPartner = [
  {
    title: 'Measurable Social Impact',
    description: 'Rigorous monitoring and evaluation ensures your investment translates into tangible outcomes for young people.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: 'Community Development',
    description: 'Direct investment in Gugulethu — addressing education, youth unemployment, and social challenges at their roots.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8" />
        <path d="M3 18h18" />
        <path d="M9 4v14" />
        <path d="M15 4v14" />
      </svg>
    ),
  },
  {
    title: 'Youth Empowerment',
    description: 'Support programmes that build agency, leadership, and pathways to employment for the next generation.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Programme Sustainability',
    description: 'Multi-year partnerships enable long-term planning, staff retention, and deepening community relationships.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: 'Responsible Community Engagement',
    description: 'Authentic partnership with a community-based organisation — not a distant donation, but a relationship.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 1.5-1.5-1-2.74-1.5-4.5-1.5A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    title: 'Education Support',
    description: 'Directly improve educational outcomes in an underserved community through proven interventions.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
];

const partnershipCategories = [
  {
    title: 'Corporate Sponsorship',
    description: 'Annual or multi-year commitments supporting HYA\'s overall operations or specific programmes. Includes branding, reporting, and employee engagement opportunities.',
    benefits: ['Brand visibility', 'Impact reporting', 'Employee volunteering', 'Site visits'],
  },
  {
    title: 'Programme Sponsorship',
    description: 'Adopt a specific programme — Afterschool, Educational Support, Psychosocial, Grief Support, Mentorship, Life Skills, or Youth Empowerment.',
    benefits: ['Focused impact', 'Programme-specific reports', 'Naming opportunities', 'Direct learner connection'],
  },
  {
    title: 'Educational Partnerships',
    description: 'Collaborations with universities, TVET colleges, and training providers for student placements, curriculum support, and pathway creation.',
    benefits: ['Student pipelines', 'Research collaboration', 'Curriculum input', 'Graduate recruitment'],
  },
  {
    title: 'Community Partnerships',
    description: 'Partnerships with local NGOs, CBOs, faith-based organisations, and community leaders to strengthen the support ecosystem.',
    benefits: ['Network amplification', 'Shared resources', 'Coordinated referrals', 'Collective advocacy'],
  },
  {
    title: 'In-Kind Contributions',
    description: 'Goods and services: learning materials, food, transport, venue space, professional services, technology, equipment.',
    benefits: ['Direct resource provision', 'Cost reduction', 'Tax benefits (where applicable)', 'Tangible impact visibility'],
  },
  {
    title: 'Volunteer Partnerships',
    description: 'Corporate volunteer programmes: skilled volunteering, team volunteering days, mentorship programmes, pro bono professional services.',
    benefits: ['Employee engagement', 'Skills-based impact', 'Team building', 'Leadership development'],
  },
];

export default function PartnershipsPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Partner With Us
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Let's work together to transform young lives in Gugulethu.
          </p>
        </div>
      </section>

      {/* WHY PARTNER */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="why-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="why-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Why Partner With HYA?
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              We offer more than a donation channel — we offer a partnership with measurable impact, deep community roots, and transparent accountability.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyPartner.map((item) => (
              <article key={item.title} className="bg-[var(--color-paper-2)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-paper-1)] text-[var(--color-accent)] mb-4">
                  {item.icon}
                </div>
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-2">{item.title}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP CATEGORIES */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-3)]" aria-labelledby="categories-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="categories-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Partnership Categories
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Choose the partnership model that aligns with your organisation's goals and capacity.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnershipCategories.map((category) => (
              <article key={category.title} className="bg-[var(--color-paper-1)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-3">{category.title}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed mb-4">{category.description}</p>
                <ul className="space-y-2" role="list">
                  {category.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-[var(--text-sm)] text-[var(--color-ink-muted)]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--color-accent)]" aria-hidden="true">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP ENQUIRY FORM */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="enquiry-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="enquiry-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Partnership Enquiry
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Tell us about your organisation and how you'd like to partner with HYA. We will respond within 3 working days.
            </p>
          </header>

          <div className="max-w-3xl mx-auto">
            <PartnershipForm />
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Let's work together to transform young lives."
        description="Whether you're a corporate CSI department, a family foundation, a local business, or an international funder — there's a partnership model that fits your goals."
        primaryCTA={{ label: 'Start a Conversation', href: '#enquiry' }}
        secondaryCTA={{ label: 'Explore Programmes', href: '/programmes' }}
        variant="accent"
      />
    </MainLayout>
  );
}