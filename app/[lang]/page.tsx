import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Ship,
  Clock,
  Globe2,
  MessageCircle,
  FileDown,
} from 'lucide-react';
import { isValidLocale, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionaries';
import { readProducts } from '@/lib/storage';
import { getLocalized } from '@/lib/products-data';
import { COMPANY } from '@/lib/company';
import { buildPageMetadata } from '@/lib/seo';
import ProductCard from '@/components/ProductCard';
import FarmToPortShowcase from '@/components/FarmToPortShowcase';
import { notFound } from 'next/navigation';

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  return buildPageMetadata({
    lang,
    path: '',
    title: dict.meta.title,
    description: dict.meta.description,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const locale: Locale = lang;
  const dict = getDictionary(locale);
  const products = await readProducts();

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#173D2B] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-80"
          style={{ backgroundImage: "url('/images/hero.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[#0F291D]/75 via-[#173D2B]/45 to-[#173D2B]/15" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full border border-[#C6A15B]/60 bg-[#0F291D]/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B] backdrop-blur-sm">
              {dict.hero.eyebrow}
            </span>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-4xl font-black tracking-tight text-[#C6A15B] drop-shadow-md sm:text-6xl lg:text-7xl">
                {locale === 'ar' ? 'آل جميل' : COMPANY.brand}
              </span>
              {locale === 'ar' && (
                <span
                  className="text-xl font-extrabold tracking-widest text-white/90 drop-shadow-sm sm:text-2xl"
                  dir="ltr"
                >
                  {COMPANY.brand}
                </span>
              )}
            </div>
            <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight drop-shadow-sm sm:text-4xl lg:text-[2.75rem]">
              {dict.hero.headline}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow-sm sm:text-lg">
              {dict.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/${locale}/products`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C6A15B] px-6 py-3.5 text-sm font-bold text-[#173D2B] transition-colors hover:bg-[#B38E48]"
              >
                <span>{dict.hero.ctaProducts}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link
                href={`/${locale}/contact#rfq`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <span>{dict.hero.ctaQuote}</span>
              </Link>
              <a
                href={`/downloads/AL-GAMEL-Company-Profile-${locale.toUpperCase()}.pdf`}
                download={`AL-GAMEL-Company-Profile-${locale.toUpperCase()}.pdf`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#C6A15B]/60 bg-[#0F291D]/70 px-5 py-3.5 text-sm font-semibold text-[#F6E2B3] backdrop-blur-sm transition-colors hover:bg-[#0F291D]"
              >
                <FileDown className="h-4 w-4 text-[#C6A15B]" />
                <span>
                  {locale === 'ar'
                    ? 'تحميل الملف التعريفي (PDF)'
                    : locale === 'ru'
                      ? 'Скачать профиль (PDF)'
                      : 'Company Profile (PDF)'}
                </span>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-xs font-medium text-white/80 sm:text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#C6A15B]" />
                <span>{dict.hero.badge1}</span>
              </div>
              <div className="flex items-center gap-2">
                <Ship className="h-4 w-4 text-[#C6A15B]" />
                <span>{dict.hero.badge2}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#C6A15B]" />
                <span>{dict.hero.badge3}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
              {dict.intro.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#173D2B] sm:text-3xl">
              {dict.intro.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#252B27]/80">{dict.intro.p1}</p>
            <p className="mt-3 text-base leading-relaxed text-[#252B27]/80">{dict.intro.p2}</p>
            <Link
              href={`/${locale}/about`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#173D2B] hover:text-[#C6A15B]"
            >
              <span>{dict.intro.cta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-[#173D2B]/10 shadow-md">
            <img
              src="/images/nat-1-large.webp"
              alt="Egyptian Agricultural Export"
              className="h-72 w-full object-cover sm:h-88"
            />
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="bg-[#F5F3EC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
                {dict.featured.eyebrow}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#173D2B] sm:text-3xl">
                {dict.featured.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#252B27]/75 sm:text-base">
                {dict.featured.subtitle}
              </p>
            </div>
            <Link
              href={`/${locale}/products`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#173D2B]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#173D2B] hover:border-[#173D2B]"
            >
              <span>{dict.featured.viewAll}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} locale={locale} dict={dict} />
            ))}
          </div>
        </div>
      </section>

      {/* 3.5 FROM FARM TO PORT GALLERY & VIDEO */}
      <FarmToPortShowcase locale={locale} />

      {/* 4. SEASONAL AVAILABILITY MATRIX */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
              {dict.seasonality.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#173D2B] sm:text-3xl">
              {dict.seasonality.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#252B27]/75 sm:text-base">
              {dict.seasonality.subtitle}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#173D2B]/15 bg-[#F5F3EC]/40">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#173D2B]/15 bg-[#173D2B] text-white">
                  <th className="px-4 py-3.5 text-start font-semibold">
                    {dict.seasonality.productCol}
                  </th>
                  {dict.seasonality.months.map((m) => (
                    <th key={m} className="px-2 py-3.5 text-center text-xs font-semibold">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((p, idx) => (
                  <tr
                    key={p.slug}
                    className={`border-b border-[#173D2B]/10 ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-[#F5F3EC]/50'
                    }`}
                  >
                    <td className="px-4 py-3 font-semibold text-[#173D2B]">
                      <Link href={`/${locale}/products/${p.slug}`} className="hover:underline">
                        {getLocalized(p.name, locale)}
                      </Link>
                    </td>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => {
                      const active = p.seasonMonths.includes(month);
                      return (
                        <td key={month} className="px-1.5 py-3 text-center">
                          <span
                            className={`inline-block h-4 w-full rounded ${
                              active ? 'bg-[#173D2B]' : 'bg-[#252B27]/10'
                            }`}
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#252B27]/75">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="inline-block h-3 w-6 rounded bg-[#173D2B]" />
                <span>{dict.seasonality.legendIn}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-3 w-6 rounded bg-[#252B27]/15" />
                <span>{dict.seasonality.legendOff}</span>
              </div>
            </div>
            <p>{dict.seasonality.note}</p>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE AL-GAMEL */}
      <section className="bg-[#173D2B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
              {dict.whyUs.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{dict.whyUs.title}</h2>
            <p className="mt-2 text-sm text-white/75 sm:text-base">{dict.whyUs.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {dict.whyUs.items.map((item, idx) => {
              const Icons = [CheckCircle2, ShieldCheck, Clock];
              const Icon = Icons[idx] || CheckCircle2;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C6A15B]/20 text-[#C6A15B]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. EXPORT PROCESS */}
      <section className="bg-[#F5F3EC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
              {dict.process.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#173D2B] sm:text-3xl">
              {dict.process.title}
            </h2>
            <p className="mt-2 text-sm text-[#252B27]/75 sm:text-base">{dict.process.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.process.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-[#173D2B]/10 bg-white p-6 shadow-sm"
              >
                <div className="text-2xl font-extrabold text-[#C6A15B]">{step.num}</div>
                <h3 className="mt-3 text-base font-bold text-[#173D2B]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#252B27]/75">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TARGET MARKETS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
              {dict.markets.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#173D2B] sm:text-3xl">
              {dict.markets.title}
            </h2>
            <p className="mt-2 text-sm text-[#252B27]/75 sm:text-base">{dict.markets.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {dict.markets.regions.map((region) => (
              <div
                key={region.name}
                className="rounded-2xl border border-[#173D2B]/10 bg-[#F5F3EC]/60 p-6"
              >
                <Globe2 className="h-6 w-6 text-[#C6A15B]" />
                <h3 className="mt-4 text-lg font-bold text-[#173D2B]">{region.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#252B27]/75">{region.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. RFQ CALL TO ACTION */}
      <section className="bg-[#173D2B] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
              {dict.ctaBanner.eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{dict.ctaBanner.title}</h2>
            <p className="mt-2 text-sm text-white/80 sm:text-base">{dict.ctaBanner.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href={`/${locale}/contact#rfq`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C6A15B] px-6 py-3.5 text-sm font-bold text-[#173D2B] hover:bg-[#B38E48]"
            >
              <span>{dict.ctaBanner.btnQuote}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-[#C6A15B]" />
              <span>{dict.ctaBanner.btnWhatsapp}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
