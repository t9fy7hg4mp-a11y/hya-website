/* ============================================================
 * MENTORSHIP PROGRAMME PAGE
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { SplitSection } from '@/components/sections/SplitSection';
import { CTASection } from '@/components/sections/CTASection';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Mentorship',
  description: 'Personal guidance, positive role models, leadership and personal growth through one-on-one mentoring relationships.',
};

const objectives = [
  'Match learners with trained mentors who provide consistent, positive adult relationships',
  'Support academic motivation, goal-setting, and educational aspiration',
  'Develop leadership skills, self-confidence, and personal agency',
  'Expand learners\' exposure to diverse career paths and life possibilities',
  'Build a network of community mentors invested in young people\'s success',
];

const activities = [
  'One-on-one mentoring sessions (minimum monthly, ideally fortnightly)',
  'Structured mentoring curriculum: goal-setting, study skills, career exploration',
  'Group mentoring events: workshops, outings, community service projects',
  'Career exposure visits: universities, workplaces, vocational training centres',
  'Leadership development: mentee-led projects, peer mentoring opportunities',
  'Mentor training and ongoing supervision: child protection, boundaries, communication',
  'Family engagement: mentor-family meetings, progress updates, shared celebrations',
  'Alumni mentoring: programme graduates returning as peer mentors',
];

const outcomes = [
  'Improved school attendance, engagement, and academic motivation',
  'Increased self-efficacy, confidence, and future orientation',
  'Expanded knowledge of educational and career pathways',
  'Stronger social skills, communication, and leadership behaviours',
  'Sustained mentor-mentee relationships beyond programme duration',
];

const mentoringModel = [
  'Community-based mentoring: mentors from local universities, professionals, community leaders',
  'Minimum 12-month commitment from mentors, with structured matching process',
  'Mentor screening: application, interview, references, background check, training',
  'Ongoing support: monthly supervision, peer learning circles, resource library',
  'Outcome tracking: quarterly check-ins, goal progress, relationship quality',
];

export default function MentorshipPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Mentorship
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Personal guidance, positive role models, leadership and personal growth.
          </p>
        </div>
      </section>

      {/* OVERVIEW */}
      <SplitSection
        headline="Programme Overview"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            The Mentorship programme connects young people with trained, caring adult mentors who provide consistent guidance, encouragement, and exposure to new possibilities. Research consistently shows that a stable, positive relationship with a non-parental adult is one of the most powerful protective factors for young people facing adversity.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Our mentors come from diverse backgrounds — university students, young professionals, retirees, community leaders — united by a commitment to walking alongside a young person on their journey. Mentoring relationships are structured, supported, and designed to empower both mentor and mentee.
          </p>
          <dl className="space-y-3 text-[var(--text-md)] text-[var(--color-ink-muted)]" role="list">
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Model:</dt>
              <dd>One-on-one, community-based, minimum 12-month commitment</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Matching:</dt>
              <dd>Structured process considering interests, needs, personality, logistics</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Support:</dt>
              <dd>Training, monthly supervision, resource library, peer circles</dd>
            </div>
          </dl>
        </>}
        image={{
          src: '/images/mentorship-placeholder.jpg',
          alt: 'Mentor and mentee in conversation during a mentoring session',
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

      {/* MENTORING MODEL */}
      <SplitSection
        headline="Our Mentoring Model"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Our model is built on evidence-based practices and adapted for the Gugulethu context.
          </p>
          <ul className="space-y-3" role="list">
            {mentoringModel.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </>}
        image={{
          src: '/images/mentoring-model-placeholder.jpg',
          alt: 'Group mentoring event with multiple mentor-mentee pairs',
          width: 720,
          height: 500,
        }}
        imagePosition="left"
        ratio="6-6"
        background="paper-3"
      />

      {/* ACTIVITIES */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="activities-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="activities-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Key Activities
            </h2>
          </header>
          <ul className="space-y-3 max-w-2xl" role="list">
            {activities.map((activity) => (
              <li key={activity} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {activity}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* INTENDED OUTCOMES */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="outcomes-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="outcomes-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Intended Outcomes
            </h2>
          </header>
          <ul className="space-y-3 max-w-2xl" role="list">
            {outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)] bg-[var(--color-paper-1)] p-4 rounded-[var(--radius-lg)] border border-[var(--color-rule)]">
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
        headline="Become a Mentor"
        description="We are always looking for committed adults to join our mentoring community. Training and ongoing support provided."
        primaryCTA={{ label: 'Apply to Mentor', href: '/get-involved' }}
        secondaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        variant="navy"
      />
    </MainLayout>
  );
}