/* ============================================================
 * NEWS LISTING PAGE
 * Article listing with categories, featured article, pagination
 * ============================================================ */

import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/MainLayout';
import { CTASection } from '@/components/sections/CTASection';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'News & Stories',
  description: 'Latest updates, impact stories, and announcements from Hannah Youth Ambassadors in Gugulethu, Cape Town.',
};

const sampleArticles = [
  {
    slug: 'launching-afterschool-programme',
    title: 'Launching Our Flagship Afterschool Programme at Mkhanyiseli Primary',
    excerpt: 'Hannah Youth Ambassadors officially launches its flagship afterschool programme at Mkhanyiseli Primary School in Gugulethu, providing academic support and mentorship to learners.',
    coverImage: '/images/news-placeholder.jpg',
    coverImageAlt: 'Learners at Mkhanyiseli Primary School',
    category: 'Programme Update',
    publishedAt: '2025-02-15',
    featured: true,
  },
  {
    slug: 'mentorship-programme-expands',
    title: 'Mentorship Programme Expands to Reach More Young People',
    excerpt: 'Our mentorship programme grows with new volunteer mentors joining from local universities and professional networks.',
    coverImage: '/images/news-placeholder.jpg',
    coverImageAlt: 'Mentor and mentee in conversation',
    category: 'Announcement',
    publishedAt: '2025-03-20',
  },
  {
    slug: 'community-partnership-announced',
    title: 'New Community Partnership Strengthens Local Support',
    excerpt: 'HYA announces a new partnership with local community organisations to expand psychosocial support services.',
    coverImage: '/images/news-placeholder.jpg',
    coverImageAlt: 'Community partnership signing',
    category: 'Partnership',
    publishedAt: '2025-04-10',
  },
  {
    slug: 'life-skills-workshop-success',
    title: 'Life Skills Workshop Equips Learners for Future Success',
    excerpt: 'Recent workshop on financial literacy and digital safety sees high engagement from Grade 10-12 learners.',
    coverImage: '/images/news-placeholder.jpg',
    coverImageAlt: 'Life skills workshop in progress',
    category: 'Programme Update',
    publishedAt: '2025-05-05',
  },
  {
    slug: 'grief-support-group-launches',
    title: 'New Grief Support Group Provides Safe Space for Young People',
    excerpt: 'Age-specific peer support groups launch for children and young people who have experienced loss.',
    coverImage: '/images/news-placeholder.jpg',
    coverImageAlt: 'Grief support group session',
    category: 'Programme Update',
    publishedAt: '2025-06-12',
  },
  {
    slug: 'volunteer-recruitment-drive',
    title: 'Volunteer Recruitment Drive Opens for 2025',
    excerpt: 'HYA seeks committed volunteers for afterschool tutoring, mentorship, and programme support roles.',
    coverImage: '/images/news-placeholder.jpg',
    coverImageAlt: 'Volunteers at work',
    category: 'Announcement',
    publishedAt: '2025-01-20',
  },
];

const categories = [
  'All',
  'Announcement',
  'Programme Update',
  'Impact Story',
  'Event',
  'Partnership',
  'Volunteer Spotlight',
];

export default function NewsPage() {
  return (
    <MainLayout>
      {/* PAGE HERO */}
      <section className="relative min-h-[50vh] flex items-center bg-[var(--color-paper-2)]" aria-labelledby="page-title">
        <div className="container py-20">
          <h1 id="page-title" className="text-[var(--text-display)] font-extrabold tracking-tight text-[var(--color-ink)] mb-6 max-w-[20ch]">
            News & Stories
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] max-w-[50ch] leading-relaxed">
            Updates from our programmes, community partnerships, and the young people we serve.
          </p>
        </div>
      </section>

      {/* NOTICE ABOUT SAMPLE CONTENT */}
      <section className="py-8 bg-[var(--color-warning)]/10 border-y border-[var(--color-warning)]/30" aria-labelledby="sample-notice">
        <div className="container">
          <div className="flex items-start gap-4 p-4 bg-[var(--color-paper-1)] rounded-[var(--radius-lg)] border border-[var(--color-warning)]/30 max-w-4xl mx-auto">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 mt-0.5 text-[var(--color-warning)]" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <div>
              <h3 id="sample-notice" className="font-semibold text-[var(--color-ink)] mb-1">Sample Content</h3>
              <p className="text-[var(--text-md)] text-[var(--color-ink-muted)]">
                Articles shown are demonstration content for development purposes. They do not represent actual HYA events or activities. Real content will be added once the organisation provides verified stories and updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="py-[var(--section-gap-s)] bg-[var(--color-paper-1)]" aria-labelledby="filter-heading">
        <div className="container">
          <div className="flex flex-wrap gap-2 justify-center" role="group" aria-label="Filter articles by category">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  category === 'All'
                    ? 'bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                    : 'bg-[var(--color-paper-2)] text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-3)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLES */}
      <section className="py-[var(--section-gap)] bg-[var(--color-paper-2)]" aria-labelledby="articles-heading">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-[var(--space-2xl)]">
            {/* Featured Article */}
            {(() => {
              const featured = sampleArticles.find((a) => a.featured);
              if (!featured) return null;

              return (
                <article className="lg:col-span-7" aria-labelledby={`article-${featured.slug}-title`}>
                  <div className="relative aspect-[16/9] rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-paper-3)] mb-6">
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
                  <div className="space-y-3">
                    <time className="text-[var(--text-xs)] text-[var(--color-neutral-3)]" dateTime={featured.publishedAt}>
                      {formatDate(featured.publishedAt)}
                    </time>
                    <h2 id={`article-${featured.slug}-title`} className="text-[var(--text-section)] font-bold tracking-tight text-[var(--color-ink)] leading-snug">
                      <Link href={`/news/${featured.slug}`} className="hover:text-[var(--color-accent)] transition-colors">
                        {featured.title}
                      </Link>
                    </h2>
                    <p className="text-[var(--text-lead)] text-[var(--color-ink-muted)] leading-relaxed">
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
              );
            })()}

            {/* Secondary Articles */}
            <div className="lg:col-span-5 space-y-6" role="list" aria-label="Recent articles">
              {sampleArticles.filter((a) => !a.featured).map((article) => (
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
                      <h3 className="text-[var(--text-sm)] font-semibold text-[var(--color-ink)] leading-snug mt-1 line-clamp-2 group-hover:text-[var(--color-accent)] transition-colors">
                        <Link href={`/news/${article.slug}`}>{article.title}</Link>
                      </h3>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Pagination */}
          <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
            <button className="px-4 py-2 text-sm font-medium text-[var(--color-ink-muted)] rounded-[var(--radius-md)] hover:bg-[var(--color-paper-3)] transition-colors" disabled>
              Previous
            </button>
            <button className="w-10 h-10 text-sm font-semibold text-[var(--color-accent)] bg-[var(--color-accent)]/10 rounded-[var(--radius-md)]">
              1
            </button>
            <button className="w-10 h-10 text-sm font-medium text-[var(--color-ink-muted)] rounded-[var(--radius-md)] hover:bg-[var(--color-paper-3)] transition-colors">
              2
            </button>
            <button className="w-10 h-10 text-sm font-medium text-[var(--color-ink-muted)] rounded-[var(--radius-md)] hover:bg-[var(--color-paper-3)] transition-colors">
              3
            </button>
            <button className="px-4 py-2 text-sm font-medium text-[var(--color-ink-muted)] rounded-[var(--radius-md)] hover:bg-[var(--color-paper-3)] transition-colors">
              Next
            </button>
          </nav>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Have a story to share?"
        description="We welcome contributions from volunteers, partners, community members, and young people themselves. Get in touch to discuss."
        primaryCTA={{ label: 'Submit a Story', href: '/contact' }}
        secondaryCTA={{ label: 'Partner With Us', href: '/partnerships' }}
        variant="navy"
      />
    </MainLayout>
  );
}