/* ============================================================
 * AFTERSCHOOL PROGRAMME PAGE
 * HYA's flagship programme - detailed page with all specifications
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { SplitSection } from '@/components/sections/SplitSection';
import { CTASection } from '@/components/sections/CTASection';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Afterschool Programme',
  description: 'HYA Afterschool Programme at Mkhanyiseli Primary School, Gugulethu — academic support, mentorship, leadership development and personal development for learners.',
};

const implementationPhases = [
  {
    phase: 'Start-Up Phase',
    period: 'Months 1–6',
    description: 'Establishing foundations, recruiting initial cohort, building partnerships.',
    items: [
      'Recruit initial learner cohort (target: 30–50 learners)',
      'Establish programme infrastructure at Mkhanyiseli Primary School',
      'Onboard and train Programme Manager, Facilitators, and Mentors',
      'Develop initial partnerships with local NGOs, universities, and businesses',
      'Commence core programme activities: homework support, supplementary tuition',
      'Implement monitoring and evaluation framework baseline assessments',
      'Establish learner recruitment and selection processes with school',
    ],
  },
  {
    phase: 'Full Implementation Phase',
    period: 'Months 7–24',
    description: 'Scaling operations, deepening impact, securing sustainability.',
    items: [
      'Expand learner intake based on capacity and performance data',
      'Implement comprehensive curriculum: academic, life skills, leadership',
      'Strengthen partnerships and secure multi-year funding commitments',
      'Conduct regular monitoring and evaluation (quarterly assessments)',
      'Scale activities based on performance data and learner feedback',
      'Develop alumni programme for continued support beyond primary school',
      'Document and share best practices for potential replication',
    ],
  },
];

const staffing = [
  { role: 'Programme Manager', description: 'Strategic oversight, resource management, implementation accountability, stakeholder relations, reporting.' },
  { role: 'Facilitators (2–4)', description: 'Deliver educational and enrichment sessions, homework support, supplementary tuition in mathematics and literacy.' },
  { role: 'Mentors (4–8)', description: 'Provide one-on-one guidance, individual support, positive role modelling, career awareness, personal development.' },
  { role: 'Volunteers (8–12)', description: 'Assist with programme activities, supervision, event support, administrative tasks, community outreach.' },
];

const monitoringTools = [
  'Standardised academic assessments (pre- and post-tests aligned with CAPS)',
  'Learner and parent surveys (termly)',
  'Focus group discussions with learners, mentors, and facilitators',
  'Observation checklists for session quality and engagement',
  'Attendance tracking and participation logs',
];

const indicators = [
  { label: 'Attendance', detail: 'Termly attendance rates, session participation frequency' },
  { label: 'Academic Improvement', detail: 'Pre- and post-assessment scores in mathematics and literacy' },
  { label: 'Participation', detail: 'Engagement in sessions, completion of activities, leadership roles' },
  { label: 'Skill Development', detail: 'Life skills competencies, leadership behaviours, confidence measures' },
];

const riskManagement = [
  { risk: 'Funding shortfalls', mitigation: 'Diversify funding sources: corporate sponsorship, grant applications, individual donors, fundraising events, in-kind contributions.' },
  { risk: 'Staff turnover', mitigation: 'Professional development opportunities, appropriate compensation, clear career pathways, volunteer pipeline for facilitator roles.' },
  { risk: 'Learner absenteeism', mitigation: 'Attendance monitoring with early intervention, family engagement, participation incentives, transport support where needed.' },
];

const sustainability = [
  'Community partnerships: Deepen relationships with Mkhanyiseli Primary, SGB, local NGOs',
  'Corporate sponsorship: Multi-year CSI commitments from local businesses',
  'Fundraising: Annual campaigns, events, individual giving programme',
  'Volunteer recruitment: University partnerships, community volunteer networks',
  'Grant applications: Targeted applications to foundations and government programmes',
];

export default function AfterschoolPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <span className="text-[var(--text-sm)] font-medium text-[var(--color-accent)] uppercase tracking-[0.05em] mb-4 block">Flagship Programme</span>
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            HYA Afterschool Programme
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Mkhanyiseli Primary School, Gugulethu, Cape Town
          </p>
        </div>
      </section>

      {/* PROGRAMME OVERVIEW */}
      <SplitSection
        headline="Programme Overview"
        subhead="The Hannah Youth Ambassadors Afterschool Programme aims to empower learners through targeted interventions that promote academic excellence, leadership skills and personal development."
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Operating at Mkhanyiseli Primary School in Gugulethu, the programme provides a safe, structured environment where learners receive comprehensive afterschool support. Our approach integrates academic support with mentorship, life skills development, and leadership opportunities — recognising that a young person's ability to thrive depends on multiple interconnected factors.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            The programme runs during school terms, Monday to Friday, from 14:00 to 17:00, with extended activities during school holidays. We work in close collaboration with the school leadership, School Governing Body (SGB), teachers, and parents to ensure alignment with the school's curriculum and the learners' needs.
          </p>
          <dl className="space-y-3 text-[var(--text-md)] text-[var(--color-ink-muted)]" role="list">
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[180px]">Location:</dt>
              <dd>Mkhanyiseli Primary School, Gugulethu, Cape Town</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[180px]">Schedule:</dt>
              <dd>Monday–Friday, 14:00–17:00 (school terms)</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[180px]">Target Group:</dt>
              <dd>Learners identified as benefiting from additional support</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[180px]">Core Focus:</dt>
              <dd>Academic support, mentorship, leadership, personal development</dd>
            </div>
          </dl>
        </>}
        image={{
          src: '/images/afterschool-placeholder.jpg',
          alt: 'Learners at Mkhanyiseli Primary School participating in afterschool activities',
          width: 720,
          height: 900,
        }}
        imagePosition="right"
        ratio="5-7"
        background="paper-1"
      />

      {/* CORE OBJECTIVES */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="objectives-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="objectives-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Core Objectives
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Every activity in the programme is designed to advance these six core objectives.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Empower Learners', description: 'Equip learners with knowledge, skills, and confidence to excel academically and personally.' },
              { title: 'Build Partnerships', description: 'Establish strong, sustainable partnerships with schools, families, NGOs, businesses, and government.' },
              { title: 'Measure Impact', description: 'Implement rigorous monitoring and evaluation to track outcomes and continuously improve.' },
              { title: 'Scale Responsibly', description: 'Grow the programme based on evidence, maintaining quality while reaching more learners.' },
              { title: 'Engage Community', description: 'Involve parents, guardians, and community members as active partners in learner development.' },
              { title: 'Holistic Development', description: 'Address academic, emotional, social, and physical development in an integrated way.' },
            ].map((obj) => (
              <article key={obj.title} className="bg-[var(--color-paper-1)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-3">{obj.title}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">{obj.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* IMPLEMENTATION PHASES */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="phases-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="phases-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Implementation Phases
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              A phased approach ensures strong foundations before scaling.
            </p>
          </header>

          <div className="space-y-8">
            {implementationPhases.map((phase) => (
              <article key={phase.phase} className="bg-[var(--color-paper-2)] rounded-[var(--radius-xl)] p-6 lg:p-8 border border-[var(--color-rule)]">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div>
                    <span className="text-[var(--text-sm)] font-medium text-[var(--color-accent)] uppercase tracking-[0.05em]">{phase.period}</span>
                    <h3 className="text-[var(--text-title)] font-bold text-[var(--color-ink)] mt-1">{phase.phase}</h3>
                  </div>
                </div>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] mb-6">{phase.description}</p>
                <ul className="space-y-3" role="list">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)]">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STAFFING */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-3)]" aria-labelledby="staffing-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="staffing-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Staffing Structure
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              A dedicated team ensures quality delivery and individual attention for every learner.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {staffing.map((role) => (
              <article key={role.role} className="bg-[var(--color-paper-1)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-3">{role.role}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">{role.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNER RECRUITMENT */}
      <SplitSection
        headline="Learner Recruitment & Selection"
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            HYA works in close collaboration with Mkhanyiseli Primary School to identify learners who would benefit from additional educational support. The selection process is designed to be fair, transparent, and focused on need.
          </p>
          <h4 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-3">Selection considers:</h4>
          <ul className="space-y-3" role="list">
            {[
              'Academic needs — learners performing below grade-level expectations in mathematics and/or literacy',
              'Socio-economic circumstances — learners from households facing financial hardship or other challenges',
              'Teacher recommendations — input from class teachers who know the learners\' needs and potential',
              'Learner needs and aspirations — the learner\'s own motivation and willingness to participate',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            The selection process is reviewed annually and adjusted based on programme capacity and community needs. No learner is excluded solely on the basis of academic performance — the programme aims to support those who need it most.
          </p>
        </>}
        image={{
          src: '/images/recruitment-placeholder.jpg',
          alt: 'Teacher and learner in conversation at Mkhanyiseli Primary School',
          width: 720,
          height: 500,
        }}
        imagePosition="left"
        ratio="6-6"
        background="paper-2"
      />

      {/* MONITORING & EVALUATION */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="monitoring-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="monitoring-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Monitoring & Evaluation
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Rigorous, transparent measurement to ensure accountability and continuous improvement.
            </p>
          </header>

          <div className="grid lg:grid-cols-2 gap-[var(--space-2xl)]">
            <div>
              <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-4">Tools</h3>
              <ul className="space-y-3" role="list">
                {monitoringTools.map((tool) => (
                  <li key={tool} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-4">Indicators</h3>
              <dl className="space-y-4" role="list">
                {indicators.map((indicator) => (
                  <div key={indicator.label} className="bg-[var(--color-paper-2)] rounded-[var(--radius-lg)] p-4 border border-[var(--color-rule)]">
                    <dt className="font-medium text-[var(--color-ink)] mb-1">{indicator.label}</dt>
                    <dd className="text-[var(--text-sm)] text-[var(--color-ink-muted)]">{indicator.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mt-12 mb-4">Performance Metrics</h3>
          <ul className="space-y-3" role="list">
            {[
              'Pre- and post-assessments in mathematics and literacy (aligned with CAPS curriculum)',
              'Termly feedback scores from learners, mentors, facilitators, and parents',
              'Project completion rates for life skills and leadership development activities',
              'Attendance and retention rates across terms and years',
            ].map((metric) => (
              <li key={metric} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {metric}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REPORTING */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="reporting-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="reporting-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Reporting Framework
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Transparent, regular communication of progress and outcomes to all stakeholders.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Quarterly Progress Reports', description: 'Programme activities, attendance, challenges, and emerging outcomes shared with school and partners.' },
              { title: 'Annual Impact Report', description: 'Comprehensive assessment of learner outcomes, programme effectiveness, and lessons learned.' },
              { title: 'Financial Reports', description: 'Transparent accounting of income, expenditure, and funding status for all donors and partners.' },
              { title: 'Impact Reports', description: 'Focused reports on specific outcome areas (academic, psychosocial, leadership) for funders.' },
            ].map((report) => (
              <article key={report.title} className="bg-[var(--color-paper-1)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-3">{report.title}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">{report.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RISK MANAGEMENT */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="risk-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="risk-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Risk Management
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Proactive identification and mitigation of risks to programme continuity and quality.
            </p>
          </header>

          <dl className="space-y-4 max-w-3xl" role="list">
            {riskManagement.map((item) => (
              <div key={item.risk} className="bg-[var(--color-paper-2)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <dt className="font-semibold text-[var(--color-ink)] mb-2 flex items-center gap-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--color-warning)]" aria-hidden="true">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  {item.risk}
                </dt>
                <dd className="text-[var(--text-md)] text-[var(--color-ink-muted)] ml-6">{item.mitigation}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-3)]" aria-labelledby="sustainability-heading">
        <div className="container">
          <header className="max-w-2xl mb-12">
            <h2 id="sustainability-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Sustainability Strategy
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              Building a programme that endures through diverse funding and deep community roots.
            </p>
          </header>

          <ul className="space-y-3 max-w-2xl" role="list">
            {sustainability.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[var(--text-md)] text-[var(--color-ink-muted)] bg-[var(--color-paper-1)] p-4 rounded-[var(--radius-lg)] border border-[var(--color-rule)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-accent)]" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Support the Afterschool Programme"
        description="Your partnership — whether through funding, volunteering, or in-kind contributions — directly enables learners at Mkhanyiseli Primary to access life-changing opportunities."
        primaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        secondaryCTA={{ label: 'Volunteer', href: '/get-involved' }}
        variant="navy"
      />
    </MainLayout>
  );
}