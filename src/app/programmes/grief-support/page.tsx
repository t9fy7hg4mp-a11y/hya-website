/* ============================================================
 * GRIEF & BEREAVEMENT SUPPORT PROGRAMME PAGE
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { SplitSection } from '@/components/sections/SplitSection';
import { CTASection } from '@/components/sections/CTASection';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Grief & Bereavement Support',
  description: 'Compassionate, age-appropriate support for children and young people experiencing loss and grief.',
};

const objectives = [
  'Provide specialised, age-appropriate grief support for children and young people who have experienced loss',
  'Normalise grief responses and reduce isolation through peer support groups',
  'Equip caregivers and teachers with tools to support grieving children',
  'Create safe spaces for expression of grief through talking, play, art, and ritual',
  'Facilitate healthy meaning-making and continuing bonds with deceased loved ones',
];

const activities = [
  'Individual grief support sessions with trained facilitators',
  'Age-specific peer support groups (separate groups for different age ranges)',
  'Memory-making activities: memory boxes, letters, photo collages, storytelling',
  'Expressive arts: drawing, clay, music, drama for non-verbal grief expression',
  'Ritual and ceremony support: creating personal goodbye rituals, anniversary acknowledgments',
  'Caregiver guidance sessions: understanding children\'s grief, communication strategies',
  'School-based support: teacher training, classroom accommodations, peer awareness',
  'Referral to specialised bereavement counsellors and clinical services when indicated',
];

const outcomes = [
  'Reduced grief-related distress and behavioural changes',
  'Improved ability to articulate feelings about loss',
  'Stronger peer connections with others who understand',
  'Caregivers better equipped to support grieving children',
  'Healthy integration of loss into life narrative over time',
];

const importantNote = 'Grief is a natural response to loss, not a mental illness. Our support focuses on normalising grief, providing safe expression, and building resilience. We refer to clinical services only when grief becomes complicated or prolonged beyond typical developmental expectations.';

export default function GriefSupportPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Grief & Bereavement Support
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Compassionate, age-appropriate support for children and young people experiencing loss.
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
            The loss of a parent, sibling, grandparent, or other significant person is a profound experience for a child or young person. In communities like Gugulethu, where multiple losses may occur due to illness, violence, or accidents, grief support is essential — yet often unavailable.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Our Grief & Bereavement Support programme provides specialised, developmentally appropriate support. We understand that children grieve differently from adults — their grief may be intermittent, expressed through play or behaviour, and re-emerge at developmental milestones. Our approach honours each child\'s unique grief journey.
          </p>
          <dl className="space-y-3 text-[var(--text-md)] text-[var(--color-ink-muted)]" role="list">
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Approach:</dt>
              <dd>Developmentally appropriate, trauma-informed, expressive</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Delivery:</dt>
              <dd>Individual, peer groups, family sessions, school support</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Age Range:</dt>
              <dd>5–18 years, grouped by developmental stage</dd>
            </div>
          </dl>
        </>}
        image={{
          src: '/images/grief-placeholder.jpg',
          alt: 'Memory box activity with facilitator and young person',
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
            Activities are chosen for their evidence base in childhood bereavement support and their cultural relevance.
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
          src: '/images/grief-activities-placeholder.jpg',
          alt: 'Peer support group for young people who have experienced loss',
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
        headline="Support Grief & Bereavement Support"
        description="Your contribution helps provide trained facilitators, memory-making materials, and safe spaces for young people navigating the profound experience of loss."
        primaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        secondaryCTA={{ label: 'Donate', href: '/donate' }}
        variant="navy"
      />
    </MainLayout>
  );
}