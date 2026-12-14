/* ============================================================
 * YOUTH EMPOWERMENT PROGRAMME PAGE
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { SplitSection } from '@/components/sections/SplitSection';
import { CTASection } from '@/components/sections/CTASection';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Youth Empowerment',
  description: 'Leadership, community participation and opportunities for young people to become agents of positive change.',
};

const objectives = [
  'Develop leadership capabilities and confidence to initiate positive change',
  'Create platforms for youth voice in community decision-making',
  'Support youth-led projects addressing community-identified needs',
  'Build networks of young leaders across Gugulethu and beyond',
  'Facilitate pathways to further education, employment, and civic participation',
];

const activities = [
  'Youth Leadership Council: elected representatives from programmes, meeting monthly',
  'Community Action Projects: youth-designed, youth-led initiatives (clean-ups, awareness campaigns, peer education)',
  'Leadership Camps: residential programmes focusing on teamwork, public speaking, project management',
  'Youth Advisory Board: advising HYA on programme design, evaluation, and strategic direction',
  'Peer Education Training: equipping young people to educate peers on health, rights, safety',
  'Civic Engagement: voter education, local government engagement, community forum participation',
  'Social Entrepreneurship: supporting youth-led micro-enterprises and social ventures',
  'Alumni Network: programme graduates mentoring current participants, sharing opportunities',
];

const outcomes = [
  'Young people initiating and leading community improvement projects',
  'Increased youth representation in school governance, community forums, ward committees',
  'Demonstrated project management, budgeting, and teamwork skills',
  'Stronger sense of agency, civic identity, and community belonging',
  'Pathways to further education, learnerships, employment, and entrepreneurship',
];

const empowermentApproach = [
  'Asset-based: starting from young people\'s strengths, knowledge, and aspirations',
  'Participatory: young people as co-designers, not beneficiaries, of programmes',
  'Intergenerational: creating dialogue between youth and elders, not separation',
  'Systems-aware: supporting young people to understand and navigate structural barriers',
  'Sustainable: building youth capacity to sustain initiatives beyond programme funding',
];

export default function YouthEmpowermentPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Youth Empowerment
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Leadership, community participation and opportunities for positive change.
          </p>
        </div>
      </section>

      {/* OVERVIEW */}
      <SplitSection
        headline="Programme Overview"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            The Youth Empowerment programme moves beyond support to agency. It creates spaces where young people are not just recipients of services but active shapers of their communities. We believe that young people who have been supported through HYA's other programmes are uniquely positioned to become leaders — they understand the challenges, they know the community, and they have the lived experience to design solutions.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Empowerment is not a gift we give; it's a capacity we nurture. Through leadership development, civic engagement, peer education, and youth-led community action, we support young people to claim their power as citizens and change-makers.
          </p>
          <dl className="space-y-3 text-[var(--text-md)] text-[var(--color-ink-muted)]" role="list">
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Core Principle:</dt>
              <dd>"Nothing about us without us" — youth as co-designers and leaders</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Pathway:</dt>
              <dd>Programme participant → Peer leader → Community change-maker</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Network:</dt>
              <dd>Alumni connecting across cohorts, supporting each other's initiatives</dd>
            </div>
          </dl>
        </>}
        image={{
          src: '/images/youth-empowerment-placeholder.jpg',
          alt: 'Youth leadership council meeting with young people facilitating discussion',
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

      {/* EMPOWERMENT APPROACH */}
      <SplitSection
        headline="Our Empowerment Approach"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            How we work to ensure empowerment is real, not rhetorical.
          </p>
          <ul className="space-y-3" role="list">
            {empowermentApproach.map((item) => (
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
          src: '/images/empowerment-approach-placeholder.jpg',
          alt: 'Youth-led community action project in Gugulethu',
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
        headline="Empower Young Leaders"
        description="Your contribution supports leadership camps, youth-led community projects, civic engagement training, and the alumni network building the next generation of Gugulethu leaders."
        primaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        secondaryCTA={{ label: 'Donate', href: '/donate' }}
        variant="navy"
      />
    </MainLayout>
  );
}