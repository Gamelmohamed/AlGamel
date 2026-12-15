import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Ship, Truck, FileCheck2, CheckCircle2, ArrowRight } from 'lucide-react';
import { isValidLocale, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionaries';
import { COMPANY } from '@/lib/company';
import { buildPageMetadata } from '@/lib/seo';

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
    path: '/logistics',
    title: `${dict.nav.logistics} | ${COMPANY.brand}`,
    description: dict.logisticsPage.subtitle,
  });
}

export default async function LogisticsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = getDictionary(locale);

  return (
    <div>
      <section className="bg-[#173D2B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
            {dict.logisticsPage.eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {dict.logisticsPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80">{dict.logisticsPage.subtitle}</p>
        </div>
      </section>

      <section className="bg-[#F5F3EC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#173D2B]">{dict.logisticsPage.modesTitle}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {dict.logisticsPage.modes.map((mode, idx) => {
              const Icon = idx === 0 ? Ship : Truck;
              return (
                <div
                  key={mode.title}
                  className="rounded-2xl border border-[#173D2B]/10 bg-white p-7 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173D2B] text-[#C6A15B]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#173D2B]">{mode.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#252B27]/80">{mode.desc}</p>
                  <ul className="mt-4 space-y-2 border-t border-[#173D2B]/10 pt-4">
                    {mode.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-sm text-[#252B27]/80">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Incoterms */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-[#173D2B]">
              {dict.logisticsPage.incotermsTitle}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {dict.logisticsPage.incoterms.map((item) => (
                <div
                  key={item.term}
                  className="rounded-2xl border border-[#173D2B]/10 bg-white p-6 shadow-sm"
                >
                  <span className="inline-block rounded-md bg-[#173D2B] px-3 py-1 text-sm font-bold text-[#C6A15B]">
                    {item.term}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#252B27]/80">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Standard Export Docs */}
          <div className="mt-12 rounded-2xl border border-[#173D2B]/10 bg-white p-8 shadow-sm">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2 text-[#173D2B]">
                  <FileCheck2 className="h-6 w-6 text-[#C6A15B]" />
                  <h2 className="text-2xl font-bold">{dict.logisticsPage.docsTitle}</h2>
                </div>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {dict.logisticsPage.docs.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5 text-sm text-[#252B27]/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#173D2B]" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/${locale}/contact#rfq`}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#173D2B] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0F291D]"
              >
                <span>{dict.nav.rfq}</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B] rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
