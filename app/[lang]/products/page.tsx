import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLocale, type Locale } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionaries';
import { readProducts } from '@/lib/storage';
import { COMPANY } from '@/lib/company';
import { buildPageMetadata } from '@/lib/seo';
import ProductsCatalogClient from '@/components/ProductsCatalogClient';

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
    path: '/products',
    title: `${dict.nav.products} | ${COMPANY.brand}`,
    description: dict.productsPage.subtitle,
  });
}

export default async function ProductsPage({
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
      <section className="bg-[#173D2B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
            {dict.productsPage.eyebrow}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            {dict.productsPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80">{dict.productsPage.subtitle}</p>
        </div>
      </section>

      <section className="bg-[#F5F3EC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductsCatalogClient products={products} locale={locale} dict={dict} />
        </div>
      </section>
    </div>
  );
}
