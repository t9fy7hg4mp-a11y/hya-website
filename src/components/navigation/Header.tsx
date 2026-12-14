/* ============================================================
 * HEADER / NAVIGATION
 * One line, 56-80px tall (craft.md §9)
 * Sticky, z-index 300 (craft.md §3)
 * Edge-aligned: wordmark + actions at opposite edges
 * ============================================================ */

'use client';

import { useState, useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/programmes', label: 'Programmes', hasDropdown: true },
  { href: '/impact', label: 'Our Impact' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
];

const programmeLinks = [
  { href: '/programmes/educational-support', label: 'Educational Support' },
  { href: '/programmes/afterschool', label: 'Afterschool Programme' },
  { href: '/programmes/psychosocial-support', label: 'Psychosocial Support' },
  { href: '/programmes/grief-support', label: 'Grief & Bereavement Support' },
  { href: '/programmes/mentorship', label: 'Mentorship' },
  { href: '/programmes/life-skills', label: 'Life Skills Development' },
  { href: '/programmes/youth-empowerment', label: 'Youth Empowerment' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-[var(--z-sticky-nav)]',
        'h-[72px]',
        'bg-[var(--color-paper-1)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-paper-1)]/80',
        'border-b border-[var(--color-rule)]',
        'transition-all duration-[var(--dur-short)]',
        scrolled && 'shadow-[var(--shadow-sm)]'
      )}
      role="banner"
    >
      <div className="container h-full flex items-center justify-between gap-4">
        {/* Logo / Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0"
          aria-label="Hannah Youth Ambassadors - Home"
        >
          <img
            src="/images/logos/logo-compact.svg"
            alt=""
            width="40"
            height="40"
            className="text-[var(--color-navy)]"
            aria-hidden="true"
          />
          <span className="font-display font-bold text-xl text-[var(--color-navy)] tracking-tight hidden sm:block">
            HYA
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavItem
              key={item.href}
              item={item}
              dropdownOpen={dropdownOpen}
              setDropdownOpen={setDropdownOpen}
              programmeLinks={programmeLinks}
            />
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="/partnerships" className="text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors">
            Partner With Us
          </Link>
          <Link
            href="/partnerships"
            className="inline-flex items-center justify-center h-12 px-6 text-base font-medium rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] focus:bg-[var(--color-accent-hover)] active:bg-[var(--color-accent-hover)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none"
          >
            Partner With Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-[var(--radius-md)] text-[var(--color-ink)] hover:bg-[var(--color-paper-2)] transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden fixed inset-0 top-[72px] bg-[var(--color-paper-1)] z-[var(--z-dropdown)] flex flex-col p-6 gap-6 border-t border-[var(--color-rule)]"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <nav className="flex flex-col gap-2" role="navigation" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <MobileNavItem
                key={item.href}
                item={item}
                dropdownOpen={dropdownOpen}
                setDropdownOpen={setDropdownOpen}
                programmeLinks={programmeLinks}
                closeMenu={() => setMobileMenuOpen(false)}
              />
            ))}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-[var(--color-rule)]">
              <Link
                href="/partnerships"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-ink)] hover:bg-[var(--color-accent-hover)] focus:bg-[var(--color-accent-hover)] active:bg-[var(--color-accent-hover)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none w-full"
              >
                Partner With Us
              </Link>
              <Link
                href="/get-involved"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] bg-[var(--color-paper-2)] text-[var(--color-ink)] border border-[var(--color-rule)] hover:bg-[var(--color-paper-3)] focus:bg-[var(--color-paper-3)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none w-full"
              >
                Get Involved
              </Link>
              <Link
                href="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center h-14 px-8 text-lg font-medium rounded-[var(--radius-md)] bg-transparent text-[var(--color-ink)] border-2 border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper-1)] focus:bg-[var(--color-ink)] focus:text-[var(--color-paper-1)] transition-colors duration-[var(--dur-short)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--color-focus)] select-none w-full"
              >
                Donate
              </Link>
            </div>
          </nav>
        </div>
      )}

      {/* Dropdown Overlay for mobile */}
      {dropdownOpen && mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[var(--z-dropdown)] lg:hidden"
          onClick={() => setDropdownOpen(null)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}

/* ============================================================
 * NAV ITEM — Desktop
 * ============================================================ */

interface NavItemProps {
  item: { href: string; label: string; hasDropdown?: boolean };
  dropdownOpen: string | null;
  setDropdownOpen: (value: string | null) => void;
  programmeLinks: { href: string; label: string }[];
}

function NavItem({ item, dropdownOpen, setDropdownOpen, programmeLinks }: NavItemProps) {
  const isOpen = dropdownOpen === item.href;

  if (item.hasDropdown) {
    return (
      <div className="relative" onMouseEnter={() => setDropdownOpen(item.href)} onMouseLeave={() => setDropdownOpen(null)}>
        <Link
          href={item.href}
          className={cn(
            'px-4 py-2.5 text-sm font-medium rounded-[var(--radius-md)]',
            'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]',
            'transition-colors duration-[var(--dur-short)]',
            isOpen && 'text-[var(--color-accent)] bg-[var(--color-paper-2)]'
          )}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          {item.label}
        </Link>

        {/* Dropdown Panel */}
        {isOpen && (
          <div
            className="absolute top-full left-0 mt-2 min-w-[220px] bg-[var(--color-paper-1)] border border-[var(--color-rule)] rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)] p-2 z-[var(--z-dropdown)]"
            role="menu"
            aria-label={`${item.label} submenu`}
          >
            {programmeLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-sm text-[var(--color-ink)] rounded-[var(--radius-md)] hover:bg-[var(--color-paper-2)] transition-colors"
                role="menuitem"
                onClick={() => setDropdownOpen(null)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        'px-4 py-2.5 text-sm font-medium rounded-[var(--radius-md)]',
        'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]',
        'transition-colors duration-[var(--dur-short)]'
      )}
    >
      {item.label}
    </Link>
  );
}

/* ============================================================
 * MOBILE NAV ITEM
 * ============================================================ */

interface MobileNavItemProps extends NavItemProps {
  closeMenu: () => void;
}

function MobileNavItem({
  item,
  dropdownOpen,
  setDropdownOpen,
  programmeLinks,
  closeMenu,
}: MobileNavItemProps) {
  const isOpen = dropdownOpen === item.href;

  if (item.hasDropdown) {
    return (
      <div className="relative">
        <button
          className={cn(
            'w-full px-4 py-3 text-left text-base font-medium rounded-[var(--radius-md)]',
            'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]',
            'transition-colors duration-[var(--dur-short)]',
            isOpen && 'text-[var(--color-accent)] bg-[var(--color-paper-2)]'
          )}
          onClick={() => setDropdownOpen(isOpen ? null : item.href)}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span className="flex items-center justify-between">
            {item.label}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </button>

        {isOpen && (
          <div className="mt-2 ml-4 space-y-1 border-l-2 border-[var(--color-accent)] pl-4" role="menu">
            {programmeLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
                role="menuitem"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        'block px-4 py-3 text-base font-medium rounded-[var(--radius-md)]',
        'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-paper-2)]',
        'transition-colors duration-[var(--dur-short)]'
      )}
      onClick={closeMenu}
    >
      {item.label}
    </Link>
  );
}