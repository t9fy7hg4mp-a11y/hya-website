/* ============================================================
 * FEATURED PROGRAMME SECTION
 * Showcase composition (layout.md §5.2): head block, then one visual across 12 cols
 * Bento or Split for programme details
 * ============================================================ */

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';

interface FeaturedProgrammeProps {
  title: string;
  subtitle: string;
  description: string;
  highlights: { title: string; description: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  cta: { label: string; href: string };
  className?: string;
}

export function FeaturedProgramme({
  title,
  subtitle,
  description,
  highlights,
  image,
  cta,
  className,
}: FeaturedProgrammeProps) {
  return (
    <section
      className={cn('py-[var(--section-gap)] bg-[var(--color-paper-3)]', className)}
      aria-labelledby="featured-programme-heading"
    >
      <div className="container">
        {/* Head Block */}
        <header className="max-w-3xl mb-12 lg:mb-16">
          <span className="text-[var(--text-sm)] font-medium text-[var(--color-accent)] uppercase tracking-[0.05em] mb-4 block">
            Featured Programme
          </span>
          <h2 id="featured-programme-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
            {title}
          </h2>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
            {subtitle}
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-[var(--space-2xl)]">
          {/* Visual - full width on mobile, 7 cols on desktop */}
          {image && (
            <div className="lg:col-span-7 lg:col-start-6 relative" style={{ aspectRatio: '16/9' }}>
              <div className="absolute inset-0 rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-paper-2)]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1440px) 58vw, 864px"
                  quality={90}
                />
              </div>
            </div>
          )}

          {/* Content - 5 cols on desktop, full on mobile */}
          <div className="lg:col-span-5 lg:col-start-1 flex flex-col justify-center">
            <div className="prose prose-invert max-w-none text-[var(--color-ink-muted)] leading-relaxed mb-8">
              <p>{description}</p>
            </div>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8" role="list" aria-label="Programme highlights">
              {highlights.map((highlight, index) => (
                <article key={highlight.title} className="bg-[var(--color-paper-1)] rounded-[var(--radius-lg)] p-6 border border-[var(--color-rule)]" role="listitem">
                  <h4 className="text-[var(--text-sm)] font-semibold text-[var(--color-ink)] mb-2">
                    {highlight.title}
                  </h4>
                  <p className="text-[var(--text-sm)] text-[var(--color-ink-muted)] leading-relaxed">
                    {highlight.description}
                  </p>
                </article>
              ))}
            </div>

            <Button size="lg" variant="primary" asChild className="w-full sm:w-auto">
              <Link href={cta.href}>{cta.label}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * COMMUNITY IMPACT SECTION
 * Statement + Figures composition for community development
 * ============================================================ */

interface CommunityImpactProps {
  headline: string;
  description: string;
  className?: string;
}

export function CommunityImpact({ headline, description, className }: CommunityImpactProps) {
  return (
    <section
      className={cn('py-[var(--section-gap)] bg-[var(--color-paper-1)]', className)}
      aria-labelledby="community-impact-heading"
    >
      <div className="container">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="community-impact-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
            {headline}
          </h2>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
            {description}
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Statement */}
          <article className="md:col-span-2 bg-[var(--color-paper-2)] rounded-[var(--radius-xl)] p-8 lg:p-12">
            <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)] mb-4">
              Building Community Partnerships
            </h3>
            <div className="prose prose-invert max-w-none text-[var(--color-ink-muted)] leading-relaxed space-y-4">
              <p>
                Sustainable change happens when communities work together. HYA actively builds partnerships with local schools, community organisations, businesses and government departments to create a network of support around every young person.
              </p>
              <p>
                Our community development approach focuses on:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Strengthening school-community connections</li>
                <li>Engaging parents and guardians in learner development</li>
                <li>Building local volunteer networks</li>
                <li>Advocating for youth-friendly community spaces</li>
                <li>Facilitating intergenerational dialogue</li>
              </ul>
            </div>
          </article>

          {/* Visual / Call to Action */}
          <article className="bg-[var(--color-navy)] text-[var(--color-navy-ink)] rounded-[var(--radius-xl)] p-8 lg:p-12 flex flex-col justify-center">
            <h3 className="text-[var(--text-title)] font-semibold mb-4">
              Join Our Community Network
            </h3>
            <p className="text-[var(--text-md)] opacity-80 mb-6 leading-relaxed">
              Whether you're a local business, community leader, school or individual, there's a place for you in building stronger communities.
            </p>
            <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto">
              <a href="/partnerships">Explore Partnership Opportunities</a>
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
}