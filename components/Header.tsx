'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Globe, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { LOCALES, LOCALE_LABELS, type Locale } from '@/lib/i18n';
import { COMPANY } from '@/lib/company';
import type { Dictionary } from '@/lib/dictionaries';
import SocialLinks from './SocialLinks';

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export default function Header({ locale, dict }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;

  const switchLocalePath = (targetLocale: Locale) => {
    const segments = pathname.split('/');
    if (LOCALES.includes(segments[1] as Locale)) {
      segments[1] = targetLocale;
      return segments.join('/') || `/${targetLocale}`;
    }
    return `/${targetLocale}${pathname}`;
  };

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/products`, label: dict.nav.products },
    { href: `/${locale}/quality`, label: dict.nav.quality },
    { href: `/${locale}/logistics`, label: dict.nav.logistics },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#173D2B]/10 bg-white/95 backdrop-blur-md">
      {/* Top Export Desk & Social Strip */}
      <div className="border-b border-[#C6A15B]/25 bg-[#173D2B] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 text-white/85">
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C6A15B]"
            >
              <Mail className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>{COMPANY.email}</span>
            </a>
            <a
              href={`tel:${COMPANY.phone}`}
              dir="ltr"
              className="hidden items-center gap-1.5 transition-colors hover:text-[#C6A15B] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#C6A15B]" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
          </div>
          <SocialLinks variant="topbar" />
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <img
            src="/images/logo-green-2x.png"
            alt="AL-GAMEL"
            className="h-12 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <div className="text-base font-bold tracking-wider text-[#173D2B]">AL-GAMEL</div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
              Egyptian Exports
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? 'text-[#173D2B] font-semibold underline decoration-[#C6A15B] decoration-2 underline-offset-8'
                  : 'text-[#252B27]/80 hover:text-[#173D2B]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Language Switcher EN | AR | RU */}
          <div className="flex items-center rounded-lg border border-[#173D2B]/15 bg-[#F5F3EC] p-0.5 text-xs font-semibold">
            <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-[#173D2B]/60 sm:block" />
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={switchLocalePath(loc)}
                className={`rounded-md px-2 py-1 transition-colors ${
                  locale === loc
                    ? 'bg-[#173D2B] text-white'
                    : 'text-[#252B27]/75 hover:text-[#173D2B]'
                }`}
              >
                {LOCALE_LABELS[loc].code}
              </Link>
            ))}
          </div>

          <Link
            href={`/${locale}/contact#rfq`}
            className="hidden items-center gap-1.5 rounded-lg bg-[#173D2B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0F291D] md:inline-flex"
          >
            <span>{dict.nav.rfq}</span>
            <ArrowUpRight className="h-4 w-4 text-[#C6A15B]" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-lg border border-[#173D2B]/15 p-2 text-[#173D2B] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#173D2B]/10 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive(link.href)
                    ? 'bg-[#F5F3EC] font-semibold text-[#173D2B]'
                    : 'text-[#252B27] hover:bg-[#F5F3EC]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={`/${locale}/contact#rfq`}
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#173D2B] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>{dict.nav.rfq}</span>
              <ArrowUpRight className="h-4 w-4 text-[#C6A15B]" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
