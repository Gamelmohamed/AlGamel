import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Package,
  Ruler,
  Ship,
  Thermometer,
  Boxes,
  Layers,
  MessageCircle,
} from 'lucide-react';
import { isValidLocale, LOCALES, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionaries';
import { getProductBySlug } from '@/lib/storage';
import { DEFAULT_PRODUCTS, getLocalized } from '@/lib/products-data';
import { COMPANY, getSiteUrl } from '@/lib/company';
import { buildPageMetadata } from '@/lib/seo';
import RfqForm from '@/components/RfqForm';
import ProductGallery from '@/components/ProductGallery';

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    DEFAULT_PRODUCTS.map((p) => ({ lang, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return buildPageMetadata({
    lang,
    path: `/products/${slug}`,
    title: getLocalized(product.seoTitle, lang),
    description: getLocalized(product.shortDesc, lang),
    image: product.image,
    imageAlt: getLocalized(product.name, lang),
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = getDictionary(locale);

  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const statusMap = {
    in_season: { label: dict.featured.inSeason, cls: 'bg-[#173D2B] text-white' },
    upcoming: { label: dict.featured.upcoming, cls: 'bg-[#C6A15B] text-[#173D2B]' },
    off_season: { label: dict.featured.offSeason, cls: 'bg-[#252B27]/80 text-white' },
  };
  const badge = statusMap[product.availability];

  const productName = getLocalized(product.name, locale);
  const siteUrl = getSiteUrl();
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: productName,
    description: getLocalized(product.shortDesc, locale),
    image: `${siteUrl}${product.image}`,
    brand: {
      '@type': 'Brand',
      name: COMPANY.brand,
    },
    countryOfOrigin: 'Egypt',
    url: `${siteUrl}/${locale}/products/${product.slug}`,
  };
  const waText = encodeURIComponent(`${dict.productDetail.whatsappPrefill} ${productName}`);
  const waHref = `${COMPANY.whatsappUrl}?text=${waText}`;

  const specs = [
    { icon: MapPin, label: dict.productDetail.originLabel, value: dict.featured.egypt },
    {
      icon: Calendar,
      label: dict.productDetail.seasonLabel,
      value: getLocalized(product.seasonLabel, locale),
    },
    {
      icon: Layers,
      label: dict.productDetail.varietiesLabel,
      value: getLocalized(product.varieties, locale),
    },
    {
      icon: Package,
      label: dict.productDetail.packagingLabel,
      value: getLocalized(product.packaging, locale),
    },
    {
      icon: Boxes,
      label: dict.productDetail.moqLabel,
      value: getLocalized(product.moq, locale),
    },
    {
      icon: Ruler,
      label: dict.productDetail.caliberLabel,
      value: getLocalized(product.calibers, locale),
    },
    {
      icon: Thermometer,
      label: dict.productDetail.tempLabel,
      value: product.storageTemp,
    },
    {
      icon: Ship,
      label: dict.productDetail.containerLoadLabel,
      value: getLocalized(product.containerLoad, locale),
    },
  ];

  return (
    <div className="bg-[#F5F3EC] py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}/products`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D2B] hover:text-[#C6A15B]"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          <span>{dict.productDetail.backToCatalog}</span>
        </Link>

        {/* Product Overview Card */}
        <div className="mt-6 grid gap-8 rounded-2xl border border-[#173D2B]/10 bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8">
          <div className="lg:col-span-5">
            <ProductGallery
              mainImage={product.image}
              gallery={product.gallery}
              productName={productName}
              badgeLabel={badge.label}
              badgeClass={badge.cls}
            />
          </div>

          <div className="lg:col-span-7">
            <h1 className="text-2xl font-extrabold text-[#173D2B] sm:text-4xl">{productName}</h1>
            <p className="mt-3 text-base leading-relaxed text-[#252B27]/80">
              {getLocalized(product.shortDesc, locale)}
            </p>

            <div className="mt-5 rounded-xl border border-[#173D2B]/10 bg-[#F5F3EC]/60 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
                {dict.productDetail.specsLabel}
              </div>
              <p className="mt-1 text-sm text-[#252B27]/85">
                {getLocalized(product.specifications, locale)}
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {specs.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-xl border border-[#173D2B]/10 p-3.5"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#252B27]/60">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-[#173D2B]">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#product-rfq"
                className="inline-flex items-center justify-center rounded-lg bg-[#173D2B] px-6 py-3 text-sm font-bold text-white hover:bg-[#0F291D]"
              >
                {dict.nav.rfq}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#173D2B]/25 bg-white px-5 py-3 text-sm font-semibold text-[#173D2B] hover:bg-[#F5F3EC]"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A15B]" />
                <span>{dict.productDetail.whatsappBtn}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Embedded Product RFQ */}
        <div id="product-rfq" className="mt-10">
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-[#173D2B]">{dict.productDetail.rfqHeading}</h2>
            <p className="mt-1 text-sm text-[#252B27]/75">{dict.productDetail.rfqSubheading}</p>
          </div>
          <RfqForm
            locale={locale}
            dict={dict}
            defaultProductSlug={product.slug}
            source={`product-page:${product.slug}`}
          />
        </div>
      </div>
    </div>
  );
}
