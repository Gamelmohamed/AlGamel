import Link from 'next/link';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/lib/dictionaries';
import { DEFAULT_PRODUCTS, getLocalized } from '@/lib/products-data';

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export default function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="bg-[#173D2B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-white.png"
                alt="AL-GAMEL"
                className="h-14 w-auto rounded-xl bg-white p-1.5 object-contain shadow-sm"
              />
              <div>
                <div className="text-lg font-bold tracking-wider">AL-GAMEL</div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#C6A15B]">
                  Egyptian Agricultural Exports
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/75">{dict.footer.tagline}</p>
            <p className="mt-3 text-xs font-semibold tracking-wide text-[#C6A15B]">
              {dict.footer.positioning}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C6A15B]">
              {dict.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href={`/${locale}`} className="hover:text-white">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-white">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/products`} className="hover:text-white">
                  {dict.nav.products}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/quality`} className="hover:text-white">
                  {dict.nav.quality}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/logistics`} className="hover:text-white">
                  {dict.nav.logistics}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-white">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C6A15B]">
              {dict.footer.productsTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/80">
              {DEFAULT_PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${locale}/products/${p.slug}`} className="hover:text-white">
                    {getLocalized(p.name, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C6A15B]">
              {dict.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                <a href={`mailto:${COMPANY.email}`} className="break-all hover:underline">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                <a href={`tel:${COMPANY.phone}`} dir="ltr" className="hover:underline">
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp Business
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                <span className="text-white/75">{dict.contactPage.locationValue}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3 text-xs text-white/70">
              <a
                href={COMPANY.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-white/20 px-2.5 py-1 hover:border-[#C6A15B] hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-white/20 px-2.5 py-1 hover:border-[#C6A15B] hover:text-white"
              >
                Facebook
              </a>
              <a
                href={COMPANY.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-white/20 px-2.5 py-1 hover:border-[#C6A15B] hover:text-white"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. {dict.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <span>{COMPANY.domain}</span>
            <Link href={`/${locale}/admin`} className="hover:text-white/90">
              {dict.nav.admin}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
