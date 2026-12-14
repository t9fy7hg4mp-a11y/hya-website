/* ============================================================
 * HERO SECTION
 * Layout.md §6: fills screen, headline ≤7 words, one sentence, 1-2 actions
 * Posture: Stage (text on 5 cols, visual on 7 at 60-75% screen tall)
 * ============================================================ */

'use client';

import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface HeroProps {
  headline: string;
  subhead: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  image?: { src: string; alt: string; width: number; height: number };
  className?: string;
  posture?: 'settled' | 'stage' | 'banner' | 'poster';
}

export function Hero({
  headline,
  subhead,
  primaryCTA,
  secondaryCTA,
  image,
  className,
  posture = 'stage',
}: HeroProps) {
  const isStage = posture === 'stage';
  const isPoster = posture === 'poster';

  return (
    <section
      className={cn(
        'relative min-h-[calc(100dvh-72px)] flex items-center',
        'overflow-hidden',
        className
      )}
      aria-labelledby="hero-heading"
    >
      {/* Background image for poster posture */}
      {isPoster && image && (
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <Image
            src={image.src}
            alt=""
            fill
            priority
            fetchPriority="high"
            className="object-cover"
            sizes="100vw"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/60 via-transparent to-transparent" />
        </div>
      )}

      <div className={cn('container relative z-10 w-full', isPoster ? 'pt-20 pb-20' : 'py-16')}>
        {isStage ? (
          /* Stage: Text left (5 cols), Visual right (7 cols) */
          <div className="grid lg:grid-cols-12 gap-[var(--space-2xl)] items-center min-h-[calc(100dvh-72px-3rem)]">
            {/* Text block - columns 1-5 */}
            <div className="lg:col-span-5 lg:col-start-1">
              <h1
                id="hero-heading"
                className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]"
              >
                {headline}
              </h1>
              <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] mb-8 max-w-[45ch] leading-relaxed">
                {subhead}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" variant="primary" asChild>
                  <a href={primaryCTA.href}>{primaryCTA.label}</a>
                </Button>
                {secondaryCTA && (
                  <Button size="lg" variant="secondary" asChild>
                    <a href={secondaryCTA.href}>{secondaryCTA.label}</a>
                  </Button>
                )}
              </div>
            </div>

            {/* Visual - columns 6-12 (7 cols) */}
            {image && (
              <div
                className="lg:col-span-7 lg:col-start-6 relative"
                style={{ aspectRatio: '4/3' }}
              >
                <div className="absolute inset-0 rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-paper-2)]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority
                    fetchPriority="high"
                    className="object-cover"
                    sizes="(max-width: 1440px) 58vw, 864px"
                    quality={90}
                  />
                </div>
                {/* Accent corner decoration */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[var(--color-accent)]/10 rounded-full blur-[120px]" aria-hidden="true" />
              </div>
            )}
          </div>
        ) : isPoster ? (
          /* Poster: Full-bleed image, content on calmest part */
          <div className="flex flex-col items-start justify-center min-h-[calc(100dvh-72px)] px-6">
            <h1
              id="hero-heading"
              className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-navy-ink)] mb-6 max-w-[20ch] relative z-10"
            >
              {headline}
            </h1>
            <p className="text-[var(--text-lead)] text-[var(--color-navy-ink)]/90 mb-8 max-w-[45ch] leading-relaxed relative z-10">
              {subhead}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 relative z-10">
              <Button size="lg" variant="primary" asChild>
                <a href={primaryCTA.href}>{primaryCTA.label}</a>
              </Button>
              {secondaryCTA && (
                <Button size="lg" variant="outline" asChild>
                  <a href={secondaryCTA.href}>{secondaryCTA.label}</a>
                </Button>
              )}
            </div>
          </div>
        ) : (
          /* Settled: Centered text, visual beside */
          <div className="grid lg:grid-cols-12 gap-[var(--space-2xl)] items-center min-h-[calc(100dvh-72px-3rem)]">
            <div className="lg:col-span-6 lg:col-start-4 text-center lg:text-left">
              <h1
                id="hero-heading"
                className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch] mx-auto lg:mx-0"
              >
                {headline}
              </h1>
              <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] mb-8 max-w-[45ch] leading-relaxed mx-auto lg:mx-0">
                {subhead}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Button size="lg" variant="primary" asChild>
                  <a href={primaryCTA.href}>{primaryCTA.label}</a>
                </Button>
                {secondaryCTA && (
                  <Button size="lg" variant="secondary" asChild>
                    <a href={secondaryCTA.href}>{secondaryCTA.label}</a>
                  </Button>
                )}
              </div>
            </div>
            {image && (
              <div className="lg:col-span-6 relative" style={{ aspectRatio: '4/3' }}>
                <div className="absolute inset-0 rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-paper-2)]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority
                    fetchPriority="high"
                    className="object-cover"
                    sizes="(max-width: 1440px) 50vw, 720px"
                    quality={90}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      {!isPoster && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--color-ink-muted)]/50">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      )}
    </section>
  );
}