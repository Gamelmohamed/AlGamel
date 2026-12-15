import type { Metadata } from 'next';
import type { Locale } from './i18n';
import { COMPANY, getSiteUrl } from './company';

interface BuildPageMetadataArgs {
  lang: Locale;
  /** Route path relative to `/${lang}`, e.g. '' for home, '/about', '/products/oranges'. */
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

const OG_LOCALE_MAP: Record<Locale, string> = {
  en: 'en_US',
  ar: 'ar_EG',
  ru: 'ru_RU',
};

export function buildPageMetadata({
  lang,
  path,
  title,
  description,
  image,
  imageAlt,
}: BuildPageMetadataArgs): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === '/' ? '' : path;
  const canonicalPath = `/${lang}${normalizedPath}`;
  const ogImage = image || '/images/og-preview-v2.jpg';
  const ogAlt = imageAlt || `${COMPANY.brand} — Egyptian Fresh Produce Export`;

  const imageEntry = image
    ? { url: ogImage, alt: ogAlt }
    : { url: ogImage, width: 1200, height: 630, alt: ogAlt };

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `/en${normalizedPath}`,
        ar: `/ar${normalizedPath}`,
        ru: `/ru${normalizedPath}`,
        'x-default': `/en${normalizedPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${canonicalPath}`,
      siteName: COMPANY.brand,
      locale: OG_LOCALE_MAP[lang],
      type: 'website',
      images: [imageEntry],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageEntry],
    },
  };
}
