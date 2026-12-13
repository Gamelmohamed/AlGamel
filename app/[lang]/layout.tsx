import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { getDirection, isValidLocale, LOCALES } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionaries';
import { COMPANY, getSiteUrl } from '@/lib/company';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const dict = getDictionary(lang);
  const siteUrl = getSiteUrl();
  const ogLocale = lang === 'ar' ? 'ar_EG' : lang === 'ru' ? 'ru_RU' : 'en_US';
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: '/en',
        ar: '/ar',
        ru: '/ru',
        'x-default': '/en',
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url: `${siteUrl}/${lang}`,
      siteName: COMPANY.brand,
      locale: ogLocale,
      type: 'website',
      images: [
        {
          url: '/images/og-preview-v2.jpg',
          width: 1200,
          height: 630,
          alt: 'AL-GAMEL — Egyptian Fresh Produce Export',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: '/images/og-preview-v2.jpg',
          width: 1200,
          height: 630,
          alt: 'AL-GAMEL — Egyptian Fresh Produce Export',
        },
      ],
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const dir = getDirection(lang);
  const fontClass = lang === 'ar' ? 'font-cairo' : 'font-inter';
  const siteUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: COMPANY.brand,
        alternateName: ['آل جميل', COMPANY.legalName],
        url: siteUrl,
        logo: `${siteUrl}/images/logo-green-2x.png`,
        email: COMPANY.email,
        telephone: COMPANY.phone,
        sameAs: [COMPANY.social.linkedin, COMPANY.social.facebook, COMPANY.social.youtube],
      },
      {
        '@type': 'WebSite',
        name: COMPANY.brand,
        url: siteUrl,
        inLanguage: ['en', 'ar', 'ru'],
      },
    ],
  };

  return (
    <div dir={dir} lang={lang} className={`flex min-h-screen flex-col ${fontClass}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header locale={lang} dict={dict} />
      <main className="flex-1">{children}</main>
      <Footer locale={lang} dict={dict} />

      {/* Floating WhatsApp Business Button */}
      <a
        href={COMPANY.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Business"
        className="fixed bottom-5 end-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#173D2B] text-white shadow-lg ring-2 ring-[#C6A15B] transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6 text-[#C6A15B]" />
      </a>
    </div>
  );
}
