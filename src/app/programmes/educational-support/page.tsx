/* ============================================================
 * EDUCATIONAL SUPPORT PROGRAMME PAGE
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { SplitSection } from '@/components/sections/SplitSection';
import { CTASection } from '@/components/sections/CTASection';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Educational Support',
  description: 'Academic assistance, learning development, educational enrichment and learner support aligned with CAPS curriculum.',
};

const objectives = [
  'Improve literacy and numeracy outcomes for participating learners',
  'Provide targeted academic support aligned with the CAPS curriculum',
  'Develop learners\' study skills, homework habits, and independent learning',
  'Bridge learning gaps exacerbated by classroom overcrowding and resource constraints',
  'Foster a positive attitude towards learning and academic achievement',
];

const activities = [
  'Small-group tutoring in mathematics and literacy (maximum 8 learners per facilitator)',
  'Homework supervision and support sessions',
  'Supplementary lessons aligned with school curriculum and pace',
  'Reading clubs and literacy development activities',
  'Mathematics problem-solving workshops',
  'Exam preparation and study skills workshops',
  'Digital literacy basics (where resources permit)',
];

const outcomes = [
  'Measurable improvement in mathematics and literacy assessment scores',
  'Increased homework completion rates and quality',
  'Improved learner confidence and engagement in classroom settings',
  'Development of independent study habits and time management skills',
  'Reduced grade repetition and dropout risk',
];

export default function EducationalSupportPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Educational Support
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Academic assistance, learning development, educational enrichment and learner support.
          </p>
        </div>
      </section>

      {/* OVERVIEW */}
      <SplitSection
        headline="Programme Overview"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            The Educational Support programme provides targeted academic assistance to learners who need extra support to meet grade-level expectations. Working in partnership with schools, we identify learners struggling with literacy and numeracy and provide structured, small-group tutoring aligned with the South African CAPS curriculum.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Our approach goes beyond homework help. We focus on building foundational skills, developing study habits, and fostering a positive relationship with learning. Facilitators work closely with classroom teachers to ensure our support complements — not duplicates — classroom instruction.
          </p>
          <dl className="space-y-3 text-[var(--text-md)] text-[var(--color-ink-muted)]" role="list">
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Focus Areas:</dt>
              <dd>Literacy, Numeracy, Study Skills, Homework Support</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Delivery:</dt>
              <dd>Small groups (max 8 learners), aligned with CAPS curriculum</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Schedule:</dt>
              <dd>After school hours, during school terms</dd>
            </div>
          </dl>
        </>}
        image={{
          src: '/images/educational-support-placeholder.jpg',
          alt: 'Small group tutoring session with facilitator and learners',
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
            Our activities are designed to be engaging, curriculum-aligned, and responsive to individual learner needs.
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
          src: '/images/activities-placeholder.jpg',
          alt: 'Learners engaged in reading club and mathematics workshop activities',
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
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              What we aim to achieve for every learner in the programme.
            </p>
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
        headline="Support Educational Support"
        description="Your contribution helps provide trained facilitators, learning materials, and safe learning spaces for learners who need extra academic support."
        primaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        secondaryCTA={{ label: 'Donate', href: '/donate' }}
        variant="navy"
      />
    </MainLayout>
  );
}