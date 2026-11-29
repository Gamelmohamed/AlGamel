import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { getDirection, isValidLocale, LOCALES } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionaries';
import { COMPANY } from '@/lib/company';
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
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      images: ['/images/og-preview.jpg'],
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

  return (
    <div dir={dir} lang={lang} className={`flex min-h-screen flex-col ${fontClass}`}>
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
