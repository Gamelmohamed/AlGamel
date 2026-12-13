export const COMPANY = {
  brand: 'AL-GAMEL',
  legalName: 'AL-GAMEL Fresh Produce Export',
  domain: 'al-gamel.com',
  email: 'export@al-gamel.com',
  phone: '+201024267088',
  phoneDisplay: '+20 102 426 7088',
  whatsappUrl: 'https://wa.me/201024267088',
  social: {
    linkedin: 'https://www.linkedin.com/company/al-gamel/',
    facebook:
      'https://www.facebook.com/people/AL-Gamel/pfbid0hnP19dz7wqnDPJv67KvBf7WiCXJeZ4FGhteBNnBTUwiKnFXcuaBbGdP4Gw3XkdfKl/',
    youtube: 'https://www.youtube.com/@%D8%A2%D9%84%D8%AC%D9%85%D9%8A%D9%84-%D9%8A2%D9%86',
  },
  farmVideoIds: ['Sp7ClSugnoI', 'DuF0HJXSi_c'],
} as const;

/**
 * Resolves the canonical public base URL for SEO metadata, sitemap, and robots.txt.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, '');
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/\/+$/, '')}`;
  }
  return 'https://al-gamel.com';
}
