import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, Target, Eye, CheckCircle2, ArrowRight } from 'lucide-react';
import { isValidLocale, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionaries';

export default async function AboutPage({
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
      {/* Page Hero */}
      <section className="bg-[#173D2B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
            {dict.about.eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {dict.about.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80">{dict.about.subtitle}</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-[#173D2B] sm:text-3xl">
              {dict.about.storyTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#252B27]/80">{dict.about.storyP1}</p>
            <p className="mt-4 text-base leading-relaxed text-[#252B27]/80">{dict.about.storyP2}</p>
            <p className="mt-4 text-base leading-relaxed text-[#252B27]/80">{dict.about.storyP3}</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#173D2B]/10 shadow-md">
            <img
              src="/images/nat-2-large.jpg"
              alt="AL-GAMEL Agricultural Exports"
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F5F3EC] py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-[#173D2B]/10 bg-white p-8 shadow-sm">
            <Target className="h-7 w-7 text-[#C6A15B]" />
            <h3 className="mt-4 text-xl font-bold text-[#173D2B]">{dict.about.missionTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#252B27]/80 sm:text-base">
              {dict.about.missionDesc}
            </p>
          </div>
          <div className="rounded-2xl border border-[#173D2B]/10 bg-white p-8 shadow-sm">
            <Eye className="h-7 w-7 text-[#C6A15B]" />
            <h3 className="mt-4 text-xl font-bold text-[#173D2B]">{dict.about.visionTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#252B27]/80 sm:text-base">
              {dict.about.visionDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#173D2B] sm:text-3xl">
            {dict.about.principlesTitle}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {dict.about.principles.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#173D2B]/10 bg-[#F5F3EC]/50 p-6"
              >
                <CheckCircle2 className="h-6 w-6 text-[#C6A15B]" />
                <h3 className="mt-4 text-lg font-bold text-[#173D2B]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#252B27]/80">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Transparency Statement */}
          <div className="mt-12 rounded-2xl border border-[#C6A15B]/40 bg-[#173D2B] p-8 text-white">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 text-[#C6A15B]">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {dict.about.transparencyTitle}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {dict.about.transparencyDesc}
                </p>
              </div>
              <Link
                href={`/${locale}/contact#rfq`}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#C6A15B] px-5 py-3 text-sm font-bold text-[#173D2B] hover:bg-[#B38E48]"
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
