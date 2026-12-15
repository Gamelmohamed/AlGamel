import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, ArrowRight, Snowflake, SearchCheck } from 'lucide-react';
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
    path: '/quality',
    title: `${dict.nav.quality} | ${COMPANY.brand}`,
    description: dict.qualityPage.subtitle,
  });
}

export default async function QualityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = getDictionary(locale);

  const icons = [SearchCheck, ShieldCheck, Snowflake, CheckCircle2];

  return (
    <div>
      <section className="bg-[#173D2B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
            {dict.qualityPage.eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {dict.qualityPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80">{dict.qualityPage.subtitle}</p>
        </div>
      </section>

      <section className="bg-[#F5F3EC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {dict.qualityPage.pillars.map((pillar, idx) => {
              const Icon = icons[idx] || ShieldCheck;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#173D2B]/10 bg-white p-7 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173D2B]/10 text-[#173D2B]">
                    <Icon className="h-6 w-6 text-[#C6A15B]" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-[#173D2B]">{pillar.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#252B27]/80">{pillar.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-8 rounded-2xl border border-[#173D2B]/10 bg-white p-8 shadow-sm lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#173D2B]">
                {dict.qualityPage.checklistTitle}
              </h2>
              <ul className="mt-6 space-y-3.5">
                {dict.qualityPage.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#252B27]/85">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#173D2B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-xl bg-[#173D2B] p-6 text-white lg:col-span-5">
              <div>
                <img
                  src="/images/nat-3-large.webp"
                  alt="Export Quality Inspection"
                  className="h-44 w-full rounded-lg object-cover"
                />
                <h3 className="mt-5 text-lg font-bold text-[#C6A15B]">
                  {dict.qualityPage.noteTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {dict.qualityPage.noteDesc}
                </p>
              </div>
              <Link
                href={`/${locale}/contact#rfq`}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#C6A15B] px-5 py-3 text-sm font-bold text-[#173D2B] hover:bg-[#B38E48]"
              >
                <span>{dict.nav.rfq}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
