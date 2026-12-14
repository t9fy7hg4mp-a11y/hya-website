/* ============================================================
 * ABOUT PAGE
 * Who We Are, Our Story, Mission, Vision, Values, Approach, Commitment
 * Timeline starting 2025, placeholder leadership profiles
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { SplitSection } from '@/components/sections/SplitSection';
import { ValueCards } from '@/components/sections/ValueCards';
import { CTASection } from '@/components/sections/CTASection';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Hannah Youth Ambassadors — our mission, vision, values, and the story behind our work empowering young people in Gugulethu, Cape Town.',
};

const timeline = [
  {
    year: '2025',
    title: 'Organisation Founded',
    description: 'Hannah Youth Ambassadors established in Gugulethu, Cape Town, with a vision to empower young people through education and psychosocial support.',
  },
  {
    year: '2025',
    title: 'Afterschool Programme Launched',
    description: 'Flagship afterschool programme begins at Mkhanyiseli Primary School, providing academic support and mentorship to learners.',
  },
  {
    year: '2026',
    title: 'Programme Expansion',
    description: 'Additional programmes developed: psychosocial support, grief counselling, life skills development, and youth empowerment initiatives.',
  },
  {
    year: '2026',
    title: 'Community Partnerships Formed',
    description: 'Partnerships established with local schools, community organisations, and businesses to strengthen support networks.',
  },
  {
    year: '2027',
    title: 'Impact Measurement Framework',
    description: 'Comprehensive monitoring and evaluation system implemented to track learner outcomes and programme effectiveness.',
  },
];

const leadership = [
  {
    name: '[Executive Director Name]',
    role: 'Executive Director',
    bio: 'Placeholder bio — to be updated with verified leadership information.',
    image: '/images/placeholder-leadership.jpg',
  },
  {
    name: '[Programme Manager Name]',
    role: 'Programme Manager',
    bio: 'Placeholder bio — to be updated with verified leadership information.',
    image: '/images/placeholder-leadership.jpg',
  },
  {
    name: '[Board Chair Name]',
    role: 'Board Chair',
    bio: 'Placeholder bio — to be updated with verified leadership information.',
    image: '/images/placeholder-leadership.jpg',
  },
];

export default function AboutPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[60vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            About Hannah Youth Ambassadors
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Empowering young people. Nurturing hope. Transforming communities.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <SplitSection
        headline="Who We Are"
        subhead="A community-based nonprofit organisation dedicated to the holistic development of young people in Gugulethu."
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Hannah Youth Ambassadors (HYA) was established in 2025 in Gugulethu, Cape Town, Western Cape. We are a youth development organisation working to empower children and young people through accessible educational support, psychosocial care, grief and bereavement support, mentorship, life skills development and youth empowerment programmes.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Our flagship programme, the HYA Afterschool Programme, operates at Mkhanyiseli Primary School in Gugulethu, providing a safe and nurturing environment where learners receive academic support, mentorship, and personal development opportunities after school hours.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            We work in partnership with schools, families, community organisations, and local businesses to create comprehensive support networks around every young person we serve.
          </p>
          <dl className="space-y-4 text-[var(--text-md)] text-[var(--color-ink-muted)]" role="list">
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Established:</dt>
              <dd>2025</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Location:</dt>
              <dd>Gugulethu, Cape Town, Western Cape, South Africa</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Flagship Programme:</dt>
              <dd>HYA Afterschool Programme at Mkhanyiseli Primary School</dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="font-medium text-[var(--color-ink)] shrink-0 min-w-[160px]">Guiding Philosophy:</dt>
              <dd>"Empowering young people, nurturing hope and transforming communities."</dd>
            </div>
          </dl>
        </>}
        image={{
          src: '/images/about-placeholder.jpg',
          alt: 'HYA team working with young learners in Gugulethu',
          width: 720,
          height: 900,
        }}
        imagePosition="right"
        ratio="5-7"
        background="paper-1"
      />

      {/* OUR STORY */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="story-heading">
        <div className="container">
          <header className="max-w-2xl mb-16">
            <h2 id="story-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Our Story
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              From a vision to a community reality — the journey of Hannah Youth Ambassadors.
            </p>
          </header>

          <div className="grid lg:grid-cols-12 gap-[var(--space-2xl)]">
            <div className="lg:col-span-7">
              <div className="prose prose-invert max-w-none text-[var(--color-ink-muted)] leading-relaxed space-y-6">
                <p>
                  Hannah Youth Ambassadors was born from a simple but powerful recognition: the young people of Gugulethu possess immense potential, but often lack access to the support systems that enable them to thrive.
                </p>
                <p>
                  In 2025, a group of community members, educators, and youth development practitioners came together to create an organisation that would bridge this gap. They envisioned a place where every young person — regardless of their circumstances — could access quality educational support, emotional care, positive role models, and opportunities to lead.
                </p>
                <p>
                  Starting with the afterschool programme at Mkhanyiseli Primary School, HYA has grown to offer seven interconnected programmes addressing the academic, emotional, and social needs of young people. Each programme was developed in response to needs identified by the community itself — learners, parents, teachers, and local leaders.
                </p>
                <p>
                  Today, HYA continues to be guided by its founding philosophy: <strong>"Empowering young people, nurturing hope and transforming communities."</strong> Every programme decision, every partnership, and every interaction is measured against this standard.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="lg:col-span-5">
              <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-6">Our Journey</h3>
              <ol className="space-y-6" role="list">
                {timeline.map((item, index) => (
                  <li key={item.year + index} className="relative pl-8 pb-8 border-l-2 border-[var(--color-rule)] last:border-0">
                    <div className="absolute left-[-8px] top-0 w-4 h-4 rounded-full bg-[var(--color-accent)] border-4 border-[var(--color-paper-2)]" aria-hidden="true" />
                    <time className="text-[var(--text-sm)] font-bold text-[var(--color-accent)] uppercase tracking-[0.05em]">{item.year}</time>
                    <h4 className="text-[var(--text-md)] font-semibold text-[var(--color-ink)] mt-1 mb-2">{item.title}</h4>
                    <p className="text-[var(--text-sm)] text-[var(--color-ink-muted)]">{item.description}</p>
                  </li>
                ))}
              </ol>
              <p className="text-[var(--text-xs)] text-[var(--color-neutral-3)] mt-4 text-center">
                Timeline is editable — milestones will be updated as verified information becomes available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <SplitSection
        headline="Our Mission"
        content={<>
          <div className="prose prose-invert max-w-none text-[var(--color-ink-muted)] leading-relaxed space-y-4">
            <p>
              To empower and transform the lives of children and young people through accessible educational support, psychosocial care, grief and bereavement support, mentorship, life skills development and youth empowerment programmes.
            </p>
            <p>
              We achieve this by working in deep partnership with schools, families, community organisations, and local businesses to create comprehensive support networks that address the whole young person — academic, emotional, and social.
            </p>
          </div>
        </>}
        image={{
          src: '/images/mission-placeholder.jpg',
          alt: 'Symbolic image representing mission - upward growth, support',
          width: 720,
          height: 500,
        }}
        imagePosition="right"
        ratio="6-6"
        background="paper-3"
      />

      <SplitSection
        headline="Our Vision"
        content={<>
          <div className="prose prose-invert max-w-none text-[var(--color-ink-muted)] leading-relaxed space-y-4">
            <p>
              To build a generation of empowered, educated, emotionally resilient and socially responsible children and young people who are equipped to overcome life's challenges, realise their full potential and become agents of positive change in their communities.
            </p>
            <p>
              We envision Gugulethu and similar communities across South Africa where every young person has the support they need to thrive — where schools are centres of community life, where mentorship is accessible to all, and where young people's voices shape the future of their communities.
            </p>
          </div>
        </>}
        image={{
          src: '/images/vision-placeholder.jpg',
          alt: 'Symbolic image representing vision - future, possibility, community',
          width: 720,
          height: 500,
        }}
        imagePosition="left"
        ratio="6-6"
        background="paper-1"
      />

      {/* GUIDING PHILOSOPHY & APPROACH */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="approach-heading">
        <div className="container">
          <header className="max-w-2xl mb-16">
            <h2 id="approach-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              Our Approach
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              How we work — the principles that guide our programmes and partnerships.
            </p>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Learner-Centred',
                description: 'Every decision starts with the needs, aspirations, and voice of the young person.',
              },
              {
                title: 'Holistic Support',
                description: 'Addressing academic, emotional, social, and physical development together.',
              },
              {
                title: 'Community-Driven',
                description: 'Programmes designed with and accountable to the communities we serve.',
              },
              {
                title: 'Evidence-Informed',
                description: 'Monitoring, evaluation, and learning embedded in every programme cycle.',
              },
              {
                title: 'Partnership-Based',
                description: 'Collaborating with schools, families, NGOs, businesses, and government.',
              },
              {
                title: 'Sustainability-Focused',
                description: 'Building local capacity and diverse funding for long-term impact.',
              },
            ].map((item) => (
              <article key={item.title} className="bg-[var(--color-paper-1)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
                <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-3">{item.title}</h3>
                <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <ValueCards
        title="Our Core Values"
        subtitle="The principles that guide every decision, every programme and every interaction."
      />

      {/* LEADERSHIP PLACEHOLDER */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-1)]" aria-labelledby="leadership-heading">
        <div className="container">
          <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <h2 id="leadership-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
                Our Team
              </h2>
              <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
                Dedicated professionals and community leaders guiding HYA's work.
              </p>
            </div>
            <p className="text-[var(--text-sm)] text-[var(--color-neutral-3)] mt-4 md:mt-0">
              Leadership profiles are placeholders — to be updated with verified information.
            </p>
          </header>

          <div className="grid md:grid-cols-3 gap-6">
            {leadership.map((member) => (
              <article key={member.role} className="bg-[var(--color-paper-2)] rounded-[var(--radius-xl)] overflow-hidden">
                <div className="aspect-square bg-[var(--color-paper-3)] relative overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="300px"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-1">{member.name}</h3>
                  <p className="text-[var(--text-sm)] text-[var(--color-accent)] mb-3">{member.role}</p>
                  <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR COMMITMENT */}
      <section className="py-[var(--section-gap)] bg-[var(--color-navy)] text-[var(--color-navy-ink)]" aria-labelledby="commitment-heading">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="commitment-heading" className="text-[var(--text-section)] font-bold tracking-tight mb-6">
              Our Commitment to Young People
            </h2>
            <div className="prose prose-invert max-w-none opacity-90 leading-relaxed space-y-4 text-left">
              <p>
                We commit to transparency in our operations, accountability in our programmes, and integrity in every interaction. We will never invent metrics, fabricate success stories, or claim partnerships that do not exist.
              </p>
              <p>
                We commit to the safety and wellbeing of every child and young person in our programmes. Our child safeguarding policies are non-negotiable and apply to every staff member, volunteer, and partner.
              </p>
              <p>
                We commit to earning the trust of the Gugulethu community every day — through consistent presence, honest communication, and measurable results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Want to learn more about our work?"
        description="Explore our programmes, read our impact reports, or get in touch to discuss how you can support young people in Gugulethu."
        primaryCTA={{ label: 'Explore Programmes', href: '/programmes' }}
        secondaryCTA={{ label: 'Contact Us', href: '/contact' }}
        variant="accent"
      />
    </MainLayout>
  );
}