'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { IMAGES } from '@/lib/myc-data';
import { SafeImage } from '@/components/SafeImage';

const NAV_ITEMS = [
  { href: '/', label: 'Accueil', accent: 'primary' as const },
  {
    href: '/decoration-artisanale',
    label: 'Décoration artisanale',
    accent: 'secondary' as const,
  },
  {
    href: '/peinture-professionnelle',
    label: 'Peinture',
    accent: 'primary' as const,
  },
  { href: '/realisations', label: 'Réalisations', accent: 'primary' as const },
  { href: '/a-propos', label: 'À propos', accent: 'primary' as const },
  { href: '/contact', label: 'Contact', accent: 'primary' as const },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin-desktop h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark / Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <SafeImage
            src={IMAGES.logo}
            alt="MYC DECO — Décoration & Peinture"
            width={160}
            height={56}
            priority
            className="h-11 lg:h-14 w-auto object-contain mix-blend-multiply"
          />
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            const activeClasses =
              item.accent === 'secondary'
                ? 'text-light-secondary border-b-2 border-light-secondary'
                : 'text-light-primary border-b-2 border-light-primary';

            const hoverClasses =
              item.accent === 'secondary'
                ? 'text-light-on-surface-variant hover:text-light-secondary'
                : 'text-light-on-surface-variant hover:text-light-primary';

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? activeClasses : hoverClasses
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Desktop Primary Action & Mobile Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-indigo-profond/90 transition-colors duration-150 font-label text-label-lg whitespace-nowrap shrink-0"
          >
            Demander un devis
          </Link>

          <Link
            href="/contact"
            className="lg:hidden inline-flex items-center justify-center px-3.5 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0"
          >
            Devis
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-low transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Menu mobile"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface px-page-margin-mobile py-4 flex flex-col gap-3"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-label text-label-lg py-1.5 whitespace-nowrap ${
                  isActive
                    ? item.accent === 'secondary'
                      ? 'text-light-secondary'
                      : 'text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
