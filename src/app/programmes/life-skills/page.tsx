/* ============================================================
 * LIFE SKILLS DEVELOPMENT PROGRAMME PAGE
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { SplitSection } from '@/components/sections/SplitSection';
import { CTASection } from '@/components/sections/CTASection';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Life Skills Development',
  description: 'Communication, decision-making, self-confidence, resilience and responsible citizenship training.',
};

const objectives = [
  'Equip young people with practical skills for navigating daily life, relationships, and future challenges',
  'Develop communication, critical thinking, and problem-solving abilities',
  'Build financial literacy, digital literacy, and career readiness foundations',
  'Foster resilience, emotional regulation, and healthy coping strategies',
  'Promote responsible citizenship, community engagement, and leadership',
];

const activities = [
  'Communication workshops: active listening, assertiveness, conflict resolution, public speaking',
  'Decision-making frameworks: values clarification, consequence analysis, goal-setting',
  'Financial literacy: budgeting, saving, understanding banking, consumer awareness',
  'Digital literacy: online safety, information evaluation, basic coding, digital citizenship',
  'Health and well-being: nutrition, physical activity, sexual health, substance awareness',
  'Career readiness: CV writing, interview skills, workplace etiquette, entrepreneurship basics',
  'Civic engagement: community mapping, local government, advocacy, volunteerism',
  'Resilience building: stress management, growth mindset, bouncing back from setbacks',
];

const outcomes = [
  'Improved communication skills and confidence in social and academic settings',
  'Demonstrated ability to set goals, make informed decisions, and solve problems',
  'Basic financial literacy: budgeting, saving, understanding financial products',
  'Digital safety awareness and responsible online behaviour',
  'Increased civic participation: volunteering, community projects, leadership roles',
];

const curriculumFocus = [
  'Foundation Phase (Grades 4–6): Self-awareness, emotions, friendships, basic safety, helping others',
  'Intermediate Phase (Grades 7–9): Identity, peer pressure, communication, money basics, digital safety',
  'Senior Phase (Grades 10–12): Career planning, financial independence, relationships, citizenship, leadership',
];

export default function LifeSkillsPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Life Skills Development
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Communication, decision-making, self-confidence, resilience and responsible citizenship.
          </p>
        </div>
      </section>

      {/* OVERVIEW */}
      <SplitSection
        headline="Programme Overview"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            The Life Skills Development programme equips young people with the practical competencies they need to navigate adolescence and transition into adulthood successfully. These are the skills that schools often lack time to teach explicitly but that determine life outcomes: how to communicate effectively, manage money, stay safe online, make healthy choices, and contribute to one's community.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Our curriculum is developmental — building from foundational self-awareness in primary school to career readiness and civic leadership in high school. Workshops are interactive, experiential, and grounded in the realities of young people's lives in Gugulethu.
          </p>
          <dl className="space-y-3 text-[var(--text-md)] text-[var(--color-ink-muted)]" role="list">
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Focus Areas:</dt>
              <dd>Communication, Decision-Making, Financial Literacy, Digital Literacy, Health, Career, Citizenship</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Delivery:</dt>
              <dd>Interactive workshops, experiential learning, project-based</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Age Range:</dt>
              <dd>Grades 4–12, curriculum adapted by developmental stage</dd>
            </div>
          </dl>
        </>}
        image={{
          src: '/images/life-skills-placeholder.jpg',
          alt: 'Life skills workshop with young people practicing communication skills',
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

      {/* CURRICULUM FOCUS */}
      <SplitSection
        headline="Developmental Curriculum Focus"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Skills are introduced and deepened across developmental stages.
          </p>
          <ul className="space-y-4" role="list">
            {curriculumFocus.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)] bg-[var(--color-paper-2)] p-4 rounded-[var(--radius-lg)] border border-[var(--color-rule)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </>}
        image={{
          src: '/images/curriculum-placeholder.jpg',
          alt: 'Young people engaged in financial literacy and digital safety workshops',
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
        headline="Support Life Skills Development"
        description="Your contribution helps deliver interactive workshops, provide learning materials, and create real-world learning experiences for young people."
        primaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        secondaryCTA={{ label: 'Donate', href: '/donate' }}
        variant="navy"
      />
    </MainLayout>
  );
}