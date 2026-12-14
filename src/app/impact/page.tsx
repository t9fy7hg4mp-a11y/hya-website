/* ============================================================
 * IMPACT PAGE
 * Professional impact reporting with placeholder metrics
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { SplitSection } from '@/components/sections/SplitSection';
import { CTASection } from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Our Impact',
  description: 'Measuring the impact of Hannah Youth Ambassadors\' programmes on young people, families, and the Gugulethu community.',
};

const impactAreas = [
  {
    title: 'Academic Development',
    description: 'Measuring improvements in literacy, numeracy, and overall academic performance through standardised assessments aligned with CAPS curriculum.',
    metrics: [
      { label: 'Literacy Improvement', value: '—', detail: 'Pre- and post-assessment scores' },
      { label: 'Numeracy Improvement', value: '—', detail: 'Pre- and post-assessment scores' },
      { label: 'Homework Completion', value: '—', detail: 'Termly tracking' },
      { label: 'Grade Progression', value: '—', detail: 'Annual promotion rates' },
    ],
  },
  {
    title: 'Personal Development',
    description: 'Tracking growth in confidence, emotional regulation, social skills, and leadership behaviours.',
    metrics: [
      { label: 'Self-Efficacy', value: '—', detail: 'Validated survey instruments' },
      { label: 'Leadership Behaviours', value: '—', detail: 'Observation checklists' },
      { label: 'Emotional Awareness', value: '—', detail: 'SEL assessment tools' },
      { label: 'Resilience Indicators', value: '—', detail: 'Coping strategy surveys' },
    ],
  },
  {
    title: 'Participation & Attendance',
    description: 'Consistent attendance is a prerequisite for impact. We track engagement across all programme activities.',
    metrics: [
      { label: 'Programme Attendance', value: '—', detail: 'Session-level tracking' },
      { label: 'Retention Rate', value: '—', detail: 'Term-over-term continuation' },
      { label: 'Family Engagement', value: '—', detail: 'Workshop attendance, meetings' },
      { label: 'Volunteer Hours', value: '—', detail: 'Mentor and volunteer contributions' },
    ],
  },
  {
    title: 'Community Engagement',
    description: 'Measuring the ripple effects of our work on families, schools, and the wider Gugulethu community.',
    metrics: [
      { label: 'School Partnerships', value: '—', detail: 'Active MOUs and collaboration depth' },
      { label: 'Community Events', value: '—', detail: 'Events hosted and attendance' },
      { label: 'Referrals Made', value: '—', detail: 'To clinical, social, educational services' },
      { label: 'Alumni Engagement', value: '—', detail: 'Graduates staying connected' },
    ],
  },
];

const meleApproach = [
  'Theory of Change: Clear logic model linking activities to outcomes to impact',
  'Mixed Methods: Quantitative (assessments, surveys) + Qualitative (focus groups, case studies)',
  'Participatory: Learners, families, mentors, and teachers as co-evaluators',
  'Developmental: Evaluation informs real-time programme improvement, not just accountability',
  'Ethical: Informed consent, data protection (POPIA), child safeguarding in all data collection',
];

const reporting = [
  { title: 'Quarterly Progress Reports', description: 'Operational updates, attendance, emerging outcomes, challenges, and adaptations for school partners and funders.' },
  { title: 'Annual Impact Report', description: 'Comprehensive assessment of outcomes against Theory of Change, with learner stories, data visualisations, and lessons learned.' },
  { title: 'Financial Reports', description: 'Transparent accounting of income, expenditure, cost per learner, and funding diversity for all donors and partners.' },
  { title: 'Impact Briefs', description: 'Focused 2–4 page briefs on specific outcome areas (academic, psychosocial, leadership) for quick stakeholder updates.' },
];

export default function ImpactPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            Our Impact
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Measuring what matters — transparent, rigorous, and learner-centred.
          </p>
        </div>
      </section>

      {/* IMPACT PHILOSOPHY */}
      <SplitSection
        headline="Impact Philosophy"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            At HYA, impact measurement is not a compliance exercise — it is a core practice that drives programme quality, honours the trust of the young people and families we serve, and ensures accountability to our partners and funders.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Our approach is guided by five principles:
          </p>
          <ul className="space-y-3" role="list">
            {[
              'Learner-centred: We measure what matters to young people, not just what is easy to count',
              'Rigorous: We use validated tools, pre-post designs, and mixed methods appropriate to each outcome',
              'Transparent: We publish our methodology, acknowledge limitations, and share findings openly',
              'Developmental: Data informs real-time programme improvement, not just end-of-year reporting',
              'Ethical: All data collection respects POPIA, child safeguarding, and informed consent',
            ].map((item) => (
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
          src: '/images/impact-philosophy-placeholder.jpg',
          alt: 'Facilitator conducting assessment with learners',
          width: 720,
          height: 500,
        }}
        imagePosition="right"
        ratio="5-7"
        background="paper-1"
      />

      {/* IMPACT AREAS */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="areas-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="areas-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Impact Areas
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Our measurement framework covers four interconnected domains of young people's development.
            </p>
          </header>

          <div className="space-y-12">
            {impactAreas.map((area) => (
              <article key={area.title} className="bg-[var(--color-paper-1)] rounded-[var(--radius-xl)] p-6 lg:p-8 border border-[var(--color-rule)]">
                <div className="mb-6">
                  <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-2">{area.title}</h3>
                  <p className="text-[var(--text-md)] text-[var(--color-ink-muted)]">{area.description}</p>
                </div>
                <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" role="list">
                  {area.metrics.map((metric) => (
                    <div key={metric.label} className="bg-[var(--color-paper-2)] rounded-[var(--radius-lg)] p-4 border border-[var(--color-rule)]">
                      <dt className="text-[var(--text-sm)] font-medium text-[var(--color-ink)] mb-1">{metric.label}</dt>
                      <dd className="text-[var(--text-display-s)] font-extrabold text-[var(--color-ink)] tabular-nums mb-1">{metric.value}</dd>
                      <dd className="text-[var(--text-xs)] text-[var(--color-neutral-3)]">{metric.detail}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <p className="text-center text-[var(--text-sm)] text-[var(--color-neutral-3)] mt-8">
            <strong>Note:</strong> All metrics show placeholder values (—). Verified data will be populated as programme monitoring and evaluation cycles are completed. We do not invent or estimate impact figures.
          </p>
        </div>
      </section>

      {/* M&E APPROACH */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="mele-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="mele-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Monitoring, Evaluation & Learning Approach
            </h2>
          </header>
          <ul className="space-y-4 max-w-3xl" role="list">
            {meleApproach.map((item) => (
              <li key={item} className="flex items-start gap-4 text-[var(--text-md)] text-[var(--color-ink-muted)] bg-[var(--color-paper-2)] p-4 rounded-[var(--radius-lg)] border border-[var(--color-rule)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                  <path d="M12 6v6l4 2" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REPORTING */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-3)]" aria-labelledby="reporting-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="reporting-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Reporting & Transparency
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Regular, accessible communication of progress and outcomes to all stakeholders.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reporting.map((report) => (
              <article key={report.title} className="bg-[var(--color-paper-1)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-3">{report.title}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">{report.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="/impact/reports"
              className="text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] flex items-center justify-center gap-1"
            >
              View Reports (Coming Soon)
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Partner in Measuring Impact"
        description="We welcome collaborations with research institutions, evaluation specialists, and funders who share our commitment to rigorous, ethical impact measurement."
        primaryCTA={{ label: 'Contact Us About Impact', href: '/contact' }}
        secondaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        variant="navy"
      />
    </MainLayout>
  );
}