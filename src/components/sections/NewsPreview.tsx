/* ============================================================
 * NEWS PREVIEW SECTION
 * Index composition (layout.md §5.15): scannable list with facts
 * Featured article + secondary articles
 * ============================================================ */

import { cn } from '@/lib/utils';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';

interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  coverImageAlt?: string;
  category: string;
  publishedAt: string;
  featured?: boolean;
}

const sampleArticles: NewsArticle[] = [
  {
    slug: 'launching-afterschool-programme',
    title: 'Launching Our Flagship Afterschool Programme at Mkhanyiseli Primary',
    excerpt: 'Hannah Youth Ambassadors officially launches its flagship afterschool programme at Mkhanyiseli Primary School in Gugulethu, providing academic support and mentorship to learners.',
    category: 'Programme Update',
    publishedAt: '2025-02-15',
    featured: true,
  },
  {
    slug: 'mentorship-programme-expands',
    title: 'Mentorship Programme Expands to Reach More Young People',
    excerpt: 'Our mentorship programme grows with new volunteer mentors joining from local universities and professional networks.',
    category: 'Announcement',
    publishedAt: '2025-03-20',
  },
  {
    slug: 'community-partnership-announced',
    title: 'New Community Partnership Strengthens Local Support',
    excerpt: 'HYA announces a new partnership with local community organisations to expand psychosocial support services.',
    category: 'Partnership',
    publishedAt: '2025-04-10',
  },
];

interface NewsPreviewProps {
  className?: string;
  title?: string;
  subtitle?: string;
  articles?: NewsArticle[];
}

export function NewsPreview({
  className,
  title = 'News & Stories',
  subtitle = 'Updates from our programmes, community partnerships and the young people we serve.',
  articles = sampleArticles,
}: NewsPreviewProps) {
  const featured = articles.find((a) => a.featured) || articles[0];
  const secondary = articles.filter((a) => !a.featured);

  return (
    <section
      className={cn('py-[var(--section-gap)] bg-[var(--color-paper-2)]', className)}
      aria-labelledby="news-heading"
    >
      <div className="container">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <h2 id="news-heading" className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] mb-4">
              {title}
            </h2>
            <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
              {subtitle}
            </p>
          </div>
          <Link
            href="/news"
            className="text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] flex items-center gap-1 mt-4 md:mt-0"
          >
            View all stories
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </header>

        <div className="grid lg:grid-cols-12 gap-[var(--space-2xl)]">
          {/* Featured Article */}
          <article className="lg:col-span-7" aria-labelledby={`article-${featured.slug}-title`}>
            <div className="relative aspect-[16/9] rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-paper-3)]">
              {featured.coverImage ? (
                <Image
                  src={featured.coverImage}
                  alt={featured.coverImageAlt || ''}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1440px) 58vw, 864px"
                  quality={85}
                />
              ) : (
                <div className="flex items-center justify-center h-full w-full text-[var(--color-neutral-3)]" aria-hidden="true">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 17" />
                  </svg>
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[var(--color-ink)]/80 to-transparent">
                <span className="text-xs font-medium text-[var(--color-paper-1)] uppercase tracking-[0.05em]">
                  {featured.category}
                </span>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <time className="text-[var(--text-xs)] text-[var(--color-neutral-3)]" dateTime={featured.publishedAt}>
                {formatDate(featured.publishedAt)}
              </time>
              <h3 id={`article-${featured.slug}-title`} className="text-[var(--text-title)] font-bold tracking-tight text-[var(--color-ink)] leading-snug">
                <Link href={`/news/${featured.slug}`} className="hover:text-[var(--color-accent)] transition-colors">
                  {featured.title}
                </Link>
              </h3>
              <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] leading-relaxed">
                {featured.excerpt}
              </p>
              <Link
                href={`/news/${featured.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors mt-2"
              >
                Read more
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </article>

          {/* Secondary Articles */}
          <div className="lg:col-span-5 space-y-6" role="list" aria-label="Recent articles">
            {secondary.map((article) => (
              <article
                key={article.slug}
                className="group flex gap-4 bg-[var(--color-paper-1)] rounded-[var(--radius-lg)] p-4 hover:shadow-[var(--shadow-md)] transition-shadow"
                role="listitem"
              >
                <div className="relative h-24 w-32 md:h-28 md:w-40 shrink-0 rounded-[var(--radius-md)] overflow-hidden bg-[var(--color-paper-3)]">
                  {article.coverImage ? (
                    <Image
                      src={article.coverImage}
                      alt={article.coverImageAlt || ''}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="160px"
                      quality={80}
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full w-full text-[var(--color-neutral-3)]" aria-hidden="true">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 17" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <span className="text-[var(--text-xs)] font-medium text-[var(--color-accent)] uppercase tracking-[0.05em]">
                      {article.category}
                    </span>
                    <time className="text-[var(--text-xs)] text-[var(--color-neutral-3)] ml-2" dateTime={article.publishedAt}>
                      {formatDate(article.publishedAt)}
                    </time>
                    <h4 className="text-[var(--text-sm)] font-semibold text-[var(--color-ink)] leading-snug mt-1 line-clamp-2 group-hover:text-[var(--color-accent)] transition-colors">
                      <Link href={`/news/${article.slug}`}>{article.title}</Link>
                    </h4>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}