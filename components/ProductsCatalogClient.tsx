'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/lib/dictionaries';
import type { Product } from '@/lib/products-data';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  locale: Locale;
  dict: Dictionary;
}

type FilterType = 'all' | 'fruits' | 'vegetables' | 'in_season';

export default function ProductsCatalogClient({ products, locale, dict }: Props) {
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = products.filter((p) => {
    if (filter === 'fruits') return p.category === 'fruits';
    if (filter === 'vegetables') return p.category === 'vegetables';
    if (filter === 'in_season') return p.availability === 'in_season';
    return true;
  });

  const tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: dict.productsPage.filterAll },
    { key: 'fruits', label: dict.productsPage.filterFruits },
    { key: 'vegetables', label: dict.productsPage.filterVegetables },
    { key: 'in_season', label: dict.productsPage.filterInSeason },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              filter === tab.key
                ? 'bg-[#173D2B] text-white'
                : 'border border-[#173D2B]/15 bg-white text-[#252B27] hover:border-[#173D2B]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#173D2B]/10 bg-white p-10 text-center text-sm text-[#252B27]/70">
          {dict.productsPage.emptyState}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} locale={locale} dict={dict} />
          ))}
        </div>
      )}
    </div>
  );
}
