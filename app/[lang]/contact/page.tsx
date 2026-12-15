import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Mail, MessageCircle, MapPin, Clock } from 'lucide-react';
import { isValidLocale, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionaries';
import { COMPANY } from '@/lib/company';
import { buildPageMetadata } from '@/lib/seo';
import RfqForm from '@/components/RfqForm';
import SocialLinks from '@/components/SocialLinks';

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
    path: '/contact',
    title: `${dict.nav.contact} | ${COMPANY.brand}`,
    description: dict.contactPage.subtitle,
  });
}

export default async function ContactPage({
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
            {dict.contactPage.eyebrow}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {dict.contactPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80">{dict.contactPage.subtitle}</p>
        </div>
      </section>

      <section className="bg-[#F5F3EC] py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-[#173D2B]/10 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#173D2B]">{dict.contactPage.directTitle}</h2>

              <div className="mt-5 space-y-5">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#252B27]/60">
                      {dict.contactPage.emailLabel}
                    </div>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="mt-0.5 block break-all text-sm font-semibold text-[#173D2B] hover:underline"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#252B27]/60">
                      {dict.contactPage.whatsappLabel}
                    </div>
                    <a
                      href={COMPANY.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="mt-0.5 block text-sm font-semibold text-[#173D2B] hover:underline"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#252B27]/60">
                      {dict.contactPage.locationLabel}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#252B27]/85">
                      {dict.contactPage.locationValue}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#252B27]/60">
                      {dict.contactPage.hoursLabel}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#252B27]/85">
                      {dict.contactPage.hoursValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#173D2B]/10 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#173D2B]">
                {locale === 'ar'
                  ? 'تابعنا على المنصات الرسمية'
                  : locale === 'ru'
                    ? 'Наши официальные каналы'
                    : 'Official Social Channels'}
              </h3>
              <div className="mt-4">
                <SocialLinks variant="contact" />
              </div>
            </div>
          </div>

          {/* RFQ Form */}
          <div id="rfq" className="lg:col-span-8">
            <RfqForm locale={locale} dict={dict} source="contact-page" />
          </div>
        </div>
      </section>
    </div>
  );
}
