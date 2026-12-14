/* ============================================================
 * PSYCHOSOCIAL SUPPORT PROGRAMME PAGE
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { SplitSection } from '@/components/sections/SplitSection';
import { CTASection } from '@/components/sections/CTASection';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Psychosocial Support',
  description: 'Emotional well-being support and age-appropriate care for children and young people facing life challenges.',
};

const objectives = [
  'Provide safe, confidential spaces for young people to express emotions and process experiences',
  'Build emotional resilience and coping skills for life\'s challenges',
  'Identify and refer learners needing specialised mental health support',
  'Strengthen protective factors: self-esteem, social connections, sense of agency',
  'Support caregivers and teachers in recognising and responding to psychosocial needs',
];

const activities = [
  'Individual counselling sessions with trained facilitators (non-clinical, supportive)',
  'Group support circles for shared experiences (grief, family challenges, bullying)',
  'Social-emotional learning workshops: self-awareness, empathy, emotional regulation',
  'Play therapy and expressive arts for younger children',
  'Life skills integration: communication, conflict resolution, boundary-setting',
  'Caregiver workshops: supporting children\'s emotional well-being at home',
  'Referral pathway to registered counsellors, social workers, and clinical services',
];

const outcomes = [
  'Improved emotional awareness and ability to articulate feelings',
  'Reduced withdrawal, increased participation in school and social activities',
  'Stronger peer relationships and support networks',
  'Early identification and referral of learners needing clinical intervention',
  'Caregivers better equipped to support children\'s emotional needs',
];

const importantNote = 'HYA does not provide clinical mental health services. Our psychosocial support is complementary and non-clinical. We maintain clear referral pathways to registered professionals for learners requiring clinical assessment or treatment.';

export default function PsychosocialSupportPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Psychosocial Support
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Emotional well-being support and age-appropriate care for children and young people.
          </p>
        </div>
      </section>

      {/* IMPORTANT DISCLAIMER */}
      <section className="py-8 bg-[var(--color-warning)]/10 border-y border-[var(--color-warning)]/30" aria-labelledby="disclaimer-heading">
        <div className="container">
          <div className="flex items-start gap-4 p-4 bg-[var(--color-paper-1)] rounded-[var(--radius-lg)] border border-[var(--color-warning)]/30">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-warning)]" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <div>
              <h3 id="disclaimer-heading" className="font-semibold text-[var(--color-ink)] mb-1">Important Note</h3>
              <p className="text-[var(--text-md)] text-[var(--color-ink-muted)]">{importantNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <SplitSection
        headline="Programme Overview"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            The Psychosocial Support programme provides emotional well-being support to children and young people navigating complex life circumstances — poverty, family instability, community violence, illness, and loss. Our approach is trauma-informed, child-centred, and culturally responsive.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            We create safe spaces where young people can express themselves, build emotional vocabulary, and develop healthy coping strategies. All support is provided by trained facilitators under supervision, with clear boundaries and referral pathways to clinical services when needed.
          </p>
          <dl className="space-y-3 text-[var(--text-md)] text-[var(--color-ink-muted)]" role="list">
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Approach:</dt>
              <dd>Trauma-informed, child-centred, non-clinical supportive care</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Delivery:</dt>
              <dd>Individual sessions, group circles, workshops, caregiver engagement</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Referrals:</dt>
              <dd>Clear pathways to registered counsellors and clinical services</dd>
            </div>
          </dl>
        </>}
        image={{
          src: '/images/psychosocial-placeholder.jpg',
          alt: 'Supportive group circle with facilitator and young people',
          width: 720,
          height: 500,
        }}
        imagePosition="right"
        ratio="5-7"
        background="paper-1"
      />

      {/* OBJECTIVES */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="objectives-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="objectives-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Programme Objectives
            </h2>
          </header>
          <ul className="space-y-3 max-w-2xl" role="list">
            {objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {obj}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ACTIVITIES */}
      <SplitSection
        headline="Key Activities"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Activities are designed to be developmentally appropriate, culturally relevant, and responsive to the lived experiences of young people in Gugulethu.
          </p>
          <ul className="space-y-3" role="list">
            {activities.map((activity) => (
              <li key={activity} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {activity}
              </li>
            ))}
          </ul>
        </>}
        image={{
          src: '/images/psychosocial-activities-placeholder.jpg',
          alt: 'Expressive arts and social-emotional learning workshop',
          width: 720,
          height: 500,
        }}
        imagePosition="left"
        ratio="6-6"
        background="paper-3"
      />

      {/* INTENDED OUTCOMES */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="outcomes-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="outcomes-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Intended Outcomes
            </h2>
          </header>
          <ul className="space-y-3 max-w-2xl" role="list">
            {outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)] bg-[var(--color-paper-2)] p-4 rounded-[var(--radius-lg)] border border-[var(--color-rule)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {outcome}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Support Psychosocial Support"
        description="Your contribution helps provide trained facilitators, safe spaces, and referral pathways for young people navigating emotional challenges."
        primaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        secondaryCTA={{ label: 'Get Involved', href: '/get-involved' }}
        variant="navy"
      />
    </MainLayout>
  );
}