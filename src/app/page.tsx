/* ============================================================
 * HOMEPAGE
 * Complete HYA homepage with all required sections
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { Hero } from '@/components/sections/Hero';
import { SplitSection } from '@/components/sections/SplitSection';
import { ProgrammeCards } from '@/components/sections/ProgrammeCards';
import { FeaturedProgramme, CommunityImpact } from '@/components/sections/FeaturedProgramme';
import { ValueCards } from '@/components/sections/ValueCards';
import { ImpactSection } from '@/components/sections/ImpactSection';
import { CTASection } from '@/components/sections/CTASection';
import { NewsPreview } from '@/components/sections/NewsPreview';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Empowering Young People. Nurturing Hope. Transforming Communities.',
  description: 'Hannah Youth Ambassadors empowers children and young people through education, psychosocial support, mentorship and personal development in Gugulethu, Cape Town.',
  openGraph: {
    title: 'Hannah Youth Ambassadors | Empowering Young People. Nurturing Hope. Transforming Communities.',
    description: 'Hannah Youth Ambassadors empowers children and young people through education, psychosocial support, mentorship and personal development in Gugulethu, Cape Town.',
    images: ['/images/og-default.jpg'],
  },
};

export default function HomePage() {
  return (
    <MainLayout>
      {/* HERO SECTION */}
      <Hero
        headline="Empowering Young People. Nurturing Hope. Transforming Communities."
        subhead="Hannah Youth Ambassadors empowers children and young people through education, psychosocial support, mentorship and personal development, creating opportunities for brighter futures and stronger communities."
        primaryCTA={{ label: 'Explore Our Programmes', href: '/programmes' }}
        secondaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        image={{
          src: '/images/hero-placeholder.jpg',
          alt: 'Young learners engaged in educational activities at Mkhanyiseli Primary School, Gugulethu',
          width: 864,
          height: 576,
        }}
        posture="stage"
      />

      {/* ORGANISATIONAL INTRODUCTION */}
      <SplitSection
        headline="Building brighter futures, one young person at a time."
        subhead="Founded in 2025, Hannah Youth Ambassadors is a community-based nonprofit organisation serving the young people of Gugulethu, Cape Town. We work in partnership with schools, families and community organisations to provide comprehensive support that addresses the academic, emotional and social needs of every young person we serve."
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Our approach is holistic and learner-centred. We recognise that a young person's ability to thrive depends on multiple interconnected factors — academic support, emotional well-being, positive role models, and a sense of belonging in their community.
          </p>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            Through our seven interconnected programmes, we create pathways for young people to overcome challenges, discover their strengths, and become active contributors to their communities.
          </p>
          <ul className="space-y-3" role="list">
            {[
              'Academic excellence through targeted educational support',
              'Emotional resilience through psychosocial and grief counselling',
              'Leadership development through mentorship and life skills',
              'Community engagement through youth empowerment initiatives',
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
          src: '/images/intro-placeholder.jpg',
          alt: 'HYA team members working with young learners in a classroom setting',
          width: 720,
          height: 900,
        }}
        imagePosition="right"
        ratio="5-7"
        background="paper-2"
      />

      {/* MISSION & VISION */}
      <SplitSection
        headline="Our Guiding Philosophy"
        subhead='"Empowering young people, nurturing hope and transforming communities."'
        content={<>
          <p className="mb-6 text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
            This philosophy captures the essence of our work: every programme, every partnership, and every interaction is designed to empower young people with the tools they need to succeed, nurture their hope for the future, and contribute to the transformation of their communities.
          </p>
          <div className="bg-[var(--color-paper-3)] rounded-[var(--radius-xl)] p-6 border border-[var(--color-rule)]">
            <h4 className="text-[var(--text-sm)] font-semibold text-[var(--color-ink)] mb-3">Our Organisational Objective</h4>
            <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
              Empower children and young people through education, psychosocial support, mentorship, personal development and community-based programmes.
            </p>
          </div>
        </>}
        image={{
          src: '/images/philosophy-placeholder.jpg',
          alt: 'Community gathering in Gugulethu showing intergenerational connection',
          width: 720,
          height: 900,
        }}
        imagePosition="left"
        ratio="5-7"
        background="paper-1"
      />

      {/* PROGRAMME CARDS */}
      <ProgrammeCards
        title="Our Programmes"
        subtitle="Seven interconnected programmes addressing the holistic needs of young people in Gugulethu and beyond."
      />

      {/* FEATURED AFTERSCHOOL PROGRAMME */}
      <FeaturedProgramme
        title="HYA Afterschool Programme"
        subtitle="Mkhanyiseli Primary School, Gugulethu, Cape Town"
        description="Our flagship programme provides comprehensive afterschool support to learners at Mkhanyiseli Primary School. Through academic tutoring, mentorship, life skills workshops and leadership development, we create a safe and nurturing environment where young people can thrive."
        highlights={[
          { title: 'Academic Support', description: 'Targeted tutoring in mathematics, literacy and science aligned with CAPS curriculum.' },
          { title: 'Learner Mentorship', description: 'One-on-one mentoring relationships with trained volunteers from local universities.' },
          { title: 'Leadership Development', description: 'Student leadership programmes building confidence, communication and civic engagement.' },
          { title: 'Personal Development', description: 'Life skills workshops covering emotional intelligence, goal-setting and decision-making.' },
          { title: 'Holistic Support', description: 'Integrated referrals for psychosocial support, nutrition and family engagement.' },
          { title: 'Community Partnership', description: 'Collaboration with school leadership, SGB and local organisations for sustainable impact.' },
        ]}
        image={{
          src: '/images/afterschool-placeholder.jpg',
          alt: 'Learners at Mkhanyiseli Primary School participating in afterschool activities',
          width: 864,
          height: 486,
        }}
        cta={{ label: 'Learn More About the Afterschool Programme', href: '/programmes/afterschool' }}
      />

      {/* CORE VALUES */}
      <ValueCards
        title="Our Core Values"
        subtitle="The principles that guide every decision, every programme and every interaction."
      />

      {/* COMMUNITY DEVELOPMENT */}
      <CommunityImpact
        headline="Community Development: Stronger Together"
        description="Sustainable change happens when communities work together. HYA actively builds partnerships with local schools, community organisations, businesses and government departments to create a network of support around every young person."
      />

      {/* IMPACT SECTION */}
      <ImpactSection
        title="Measuring What Matters"
        subtitle="Our impact journey is growing. Programme results will be shared as verified data becomes available."
      />

      {/* PARTNERSHIP CTA */}
      <CTASection
        headline="Together, we can create lasting change."
        description="We invite companies, foundations, community organisations and individuals to partner with HYA. Your support — whether financial, in-kind, or through volunteer time — directly enables young people in Gugulethu to access the opportunities they deserve."
        primaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        secondaryCTA={{ label: 'Get Involved', href: '/get-involved' }}
        variant="navy"
      />

      {/* NEWS PREVIEW */}
      <NewsPreview
        title="News & Updates"
        subtitle="Stories from our programmes, community partnerships and the young people we serve."
      />

      {/* FINAL CTA */}
      <CTASection
        headline="Ready to make a difference?"
        description="Every contribution — big or small — helps us empower more young people, nurture more hope, and transform more communities."
        primaryCTA={{ label: 'Support Our Mission', href: '/donate' }}
        secondaryCTA={{ label: 'Volunteer With Us', href: '/get-involved' }}
        variant="accent"
      />
    </MainLayout>
  );
}