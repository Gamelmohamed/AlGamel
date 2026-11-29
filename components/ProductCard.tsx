import Link from 'next/link';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/lib/dictionaries';
import { getLocalized, type Product } from '@/lib/products-data';

interface ProductCardProps {
  product: Product;
  locale: Locale;
  dict: Dictionary;
}

export default function ProductCard({ product, locale, dict }: ProductCardProps) {
  const statusMap = {
    in_season: {
      label: dict.featured.inSeason,
      cls: 'bg-[#173D2B] text-white',
    },
    upcoming: {
      label: dict.featured.upcoming,
      cls: 'bg-[#C6A15B] text-[#173D2B]',
    },
    off_season: {
      label: dict.featured.offSeason,
      cls: 'bg-[#252B27]/75 text-white',
    },
  };

  const badge = statusMap[product.availability];

  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#173D2B]/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#C6A15B] hover:shadow-md"
    >
      <div className="relative h-52 w-full overflow-hidden bg-[#F5F3EC]">
        <img
          src={product.image}
          alt={getLocalized(product.name, locale)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 start-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${badge.cls}`}
        >
          {badge.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-[#252B27]/65">
          <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" />
          <span>
            {dict.featured.origin}: {dict.featured.egypt}
          </span>
        </div>

        <h3 className="mt-2 text-lg font-bold text-[#173D2B] group-hover:text-[#0F291D]">
          {getLocalized(product.name, locale)}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm text-[#252B27]/75">
          {getLocalized(product.shortDesc, locale)}
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#F5F3EC] px-3 py-2 text-xs text-[#173D2B]">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-[#C6A15B]" />
          <span className="font-semibold">{dict.featured.seasonLabel}:</span>
          <span>{getLocalized(product.seasonLabel, locale)}</span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#173D2B]/10 pt-3 text-sm font-semibold text-[#173D2B]">
          <span>{dict.featured.viewSpecs}</span>
          <ArrowRight className="h-4 w-4 text-[#C6A15B] transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
