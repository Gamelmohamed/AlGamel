import type { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/i18n';
import { DEFAULT_PRODUCTS } from '@/lib/products-data';
import { getSiteUrl } from '@/lib/company';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const staticRoutes = ['', '/about', '/products', '/quality', '/logistics', '/contact'];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '' ? 1.0 : 0.8,
      });
    }

    for (const product of DEFAULT_PRODUCTS) {
      entries.push({
        url: `${baseUrl}/${locale}/products/${product.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
      });
    }
  }

  return entries;
}
