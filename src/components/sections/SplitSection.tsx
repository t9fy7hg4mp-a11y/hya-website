/* ============================================================
 * SPLIT SECTION
 * Layout.md §5.1: Text block beside visual on columns 6-12 or 7-12
 * 440px tall or more at 4:3 to 4:5 (portrait for product photograph)
 * Swap side at most once a page; change ratio between splits
 * ============================================================ */

import { cn } from '@/lib/utils';
import Image from 'next/image';

interface SplitSectionProps {
  headline: string;
  subhead?: string;
  content: React.ReactNode;
  image?: { src: string; alt: string; width: number; height: number };
  imagePosition?: 'left' | 'right';
  ratio?: '5-7' | '6-6' | '4-8' | '7-5';
  className?: string;
  background?: 'paper-1' | 'paper-2' | 'paper-3';
  id?: string;
  'aria-labelledby'?: string;
}

const ratioClasses = {
  '5-7': 'lg:col-span-5 lg:col-start-1',
  '6-6': 'lg:col-span-6 lg:col-start-1',
  '4-8': 'lg:col-span-4 lg:col-start-1',
  '7-5': 'lg:col-span-7 lg:col-start-1',
};

const imageRatioClasses = {
  '5-7': 'lg:col-span-7 lg:col-start-6',
  '6-6': 'lg:col-span-6 lg:col-start-7',
  '4-8': 'lg:col-span-8 lg:col-start-5',
  '7-5': 'lg:col-span-5 lg:col-start-8',
};

const backgroundClasses = {
  'paper-1': 'bg-[var(--color-paper-1)]',
  'paper-2': 'bg-[var(--color-paper-2)]',
  'paper-3': 'bg-[var(--color-paper-3)]',
};

export function SplitSection({
  headline,
  subhead,
  content,
  image,
  imagePosition = 'right',
  ratio = '5-7',
  className,
  background = 'paper-1',
  id,
  'aria-labelledby': ariaLabelledby,
}: SplitSectionProps) {
  const isImageLeft = imagePosition === 'left';
  const textCols = isImageLeft ? ratioClasses[ratio].replace('col-start-1', 'col-start-7') : ratioClasses[ratio];
  const imageCols = isImageLeft ? imageRatioClasses[ratio].replace('col-start-6', 'col-start-1').replace('col-start-7', 'col-start-1').replace('col-start-5', 'col-start-1').replace('col-start-8', 'col-start-1') : imageRatioClasses[ratio];

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn(
        'py-[var(--section-gap)]',
        backgroundClasses[background],
        className
      )}
    >
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-[var(--space-2xl)] items-center">
          {/* Text Block */}
          <div className={cn(textCols, isImageLeft && 'lg:col-start-7')}>
            <header className="mb-8 max-w-[30ch]">
              <h2 className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
                {headline}
              </h2>
              {subhead && (
                <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
                  {subhead}
                </p>
              )}
            </header>
            <div className="max-w-[50ch]">
              {content}
            </div>
          </div>

          {/* Visual */}
          {image && (
            <div
              className={cn(
                'relative',
                imageCols,
                isImageLeft && 'lg:col-start-1'
              )}
              style={{ aspectRatio: '4/5' }}
            >
              <div className="absolute inset-0 rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-paper-2)]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1440px) 58vw, 864px"
                  quality={90}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * MISSION VISION SPLIT — Specialised for mission/vision side by side
 * ============================================================ */

interface MissionVisionProps {
  mission: { title: string; content: React.ReactNode };
  vision: { title: string; content: React.ReactNode };
  className?: string;
}

export function MissionVisionSplit({ mission, vision, className }: MissionVisionProps) {
  return (
    <section
      className={cn('py-[var(--section-gap)] bg-[var(--color-paper-2)]', className)}
      aria-labelledby="mission-vision-heading"
    >
      <div className="container">
        <header className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="mission-vision-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
            Our Mission & Vision
          </h2>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
            The guiding principles that drive everything we do.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <article className="bg-[var(--color-paper-1)] rounded-[var(--radius-xl)] p-8 h-full border border-[var(--color-rule)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M21 10V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8" />
                  <path d="M3 18h18" />
                  <path d="M9 4v14" />
                  <path d="M15 4v14" />
                </svg>
              </div>
              <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)]">{mission.title}</h3>
            </div>
            <div className="prose prose-invert max-w-none text-[var(--color-ink-muted)] leading-relaxed">
              {mission.content}
            </div>
          </article>

          {/* Vision */}
          <article className="bg-[var(--color-paper-1)] rounded-[var(--radius-xl)] p-8 h-full border border-[var(--color-rule)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-navy)]/10 text-[var(--color-navy)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <h3 className="text-[var(--text-title)] font-semibold text-[var(--color-ink)]">{vision.title}</h3>
            </div>
            <div className="prose prose-invert max-w-none text-[var(--color-ink-muted)] leading-relaxed">
              {vision.content}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}