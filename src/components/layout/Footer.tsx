/* ============================================================
 * FOOTER
 * Mast style: wordmark large over links (layout.md §10)
 * 200-400px tall, legal line, credits
 * ============================================================ */

import Link from 'next/link';
import { cn } from '@/lib/utils';

const footerLinks = {
  organisation: [
    { href: '/about', label: 'About Us' },
    { href: '/programmes', label: 'Our Programmes' },
    { href: '/impact', label: 'Our Impact' },
    { href: '/news', label: 'News & Stories' },
    { href: '/contact', label: 'Contact' },
  ],
  getInvolved: [
    { href: '/get-involved', label: 'Volunteer' },
    { href: '/get-involved', label: 'Become a Mentor' },
    { href: '/partnerships', label: 'Partner With Us' },
    { href: '/donate', label: 'Donate' },
  ],
  policies: [
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/child-safeguarding', label: 'Child Safeguarding' },
    { href: '/terms', label: 'Terms of Use' },
  ],
  programmes: [
    { href: '/programmes/educational-support', label: 'Educational Support' },
    { href: '/programmes/afterschool', label: 'Afterschool Programme' },
    { href: '/programmes/psychosocial-support', label: 'Psychosocial Support' },
    { href: '/programmes/grief-support', label: 'Grief & Bereavement Support' },
    { href: '/programmes/mentorship', label: 'Mentorship' },
    { href: '/programmes/life-skills', label: 'Life Skills Development' },
    { href: '/programmes/youth-empowerment', label: 'Youth Empowerment' },
  ],
};

const socialLinks = [
  { href: '#', label: 'Facebook', icon: 'facebook' },
  { href: '#', label: 'Instagram', icon: 'instagram' },
  { href: '#', label: 'LinkedIn', icon: 'linkedin' },
  { href: '#', label: 'Twitter', icon: 'twitter' },
];

function SocialIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    facebook: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
    instagram: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
    linkedin: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    twitter: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
  };
  return icons[name] || null;
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-paper-2)] border-t border-[var(--color-rule)]" role="contentinfo">
      {/* Main footer content */}
      <div className="container py-16 lg:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand column - wider */}
          <div className="col-span-2 lg:col-span-2 xl:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6" aria-label="Hannah Youth Ambassadors - Home">
              <img src="/images/logos/logo-compact.svg" alt="" width="48" height="48" className="text-[var(--color-navy)]" aria-hidden="true" />
              <span className="font-display font-bold text-2xl text-[var(--color-navy)] tracking-tight">HYA</span>
            </Link>
            <p className="text-[var(--text-md)] text-[var(--color-ink-muted)] max-w-xs mb-6 leading-relaxed">
              Empowering young people. Nurturing hope. Transforming communities.
            </p>
            <p className="text-[var(--text-sm)] text-[var(--color-ink-muted)] max-w-xs mb-6 leading-relaxed">
              Hannah Youth Ambassadors is a nonprofit youth development organisation based in Gugulethu, Cape Town.
            </p>
            <div className="flex items-center gap-4" role="list" aria-label="Social media links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon name={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <nav aria-label="Organisation" className="col-span-2 lg:col-span-1">
            <h3 className="font-display font-semibold text-[var(--text-title)] text-[var(--color-ink)] mb-4">Organisation</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.organisation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-sm)] text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Get Involved" className="col-span-2 lg:col-span-1">
            <h3 className="font-display font-semibold text-[var(--text-title)] text-[var(--color-ink)] mb-4">Get Involved</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.getInvolved.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-sm)] text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Programmes" className="col-span-2 lg:col-span-1">
            <h3 className="font-display font-semibold text-[var(--text-title)] text-[var(--color-ink)] mb-4">Programmes</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.programmes.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-sm)] text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <hr className="my-12 border-[var(--color-rule)]" aria-hidden="true" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[var(--text-sm)] text-[var(--color-ink-muted)]">
            © {currentYear} Hannah Youth Ambassadors. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-4 md:gap-6">
            {footerLinks.policies.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[var(--text-sm)] text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Photo credits placeholder - would be populated by Hallmark */}
      <div className="hidden" data-credits>
        <p className="text-[var(--text-xs)] text-[var(--color-ink-muted)]">
          Photographs: Placeholder credits - replace with actual library photo credits
        </p>
      </div>
    </footer>
  );
}