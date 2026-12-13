'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductGalleryProps {
  mainImage: string;
  gallery?: string[];
  productName: string;
  badgeLabel: string;
  badgeClass: string;
}

export default function ProductGallery({
  mainImage,
  gallery,
  productName,
  badgeLabel,
  badgeClass,
}: ProductGalleryProps) {
  // Build deduplicated image list starting with mainImage
  const images = Array.from(
    new Set([mainImage, ...(gallery ?? [])].filter((src): src is string => Boolean(src)))
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = images[activeIndex] ?? mainImage;
  const hasMultiple = images.length > 1;

  const showPrev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  const showNext = () => setActiveIndex((prev) => (prev + 1) % images.length);

  return (
    <div>
      <div className="group relative overflow-hidden rounded-xl bg-[#F5F3EC]">
        <img
          src={currentImage}
          alt={productName}
          className="h-80 w-full object-cover transition-opacity duration-200 sm:h-96"
        />
        <span
          className={`absolute start-3 top-3 rounded-full px-3.5 py-1 text-xs font-bold shadow-sm ${badgeClass}`}
        >
          {badgeLabel}
        </span>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous image"
              className="absolute start-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#173D2B]/75 text-white opacity-90 shadow-md backdrop-blur-sm transition hover:bg-[#173D2B] sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute end-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#173D2B]/75 text-white opacity-90 shadow-md backdrop-blur-sm transition hover:bg-[#173D2B] sm:opacity-0 sm:group-hover:opacity-100"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>
            <span className="absolute bottom-3 end-3 rounded-full bg-black/55 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">
              {activeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {images.map((img, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={img}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`${productName} ${idx + 1}`}
                aria-pressed={isActive}
                className={`overflow-hidden rounded-lg border-2 transition-all duration-150 focus:outline-none ${
                  isActive
                    ? 'border-[#C6A15B] ring-2 ring-[#C6A15B]/40'
                    : 'border-[#173D2B]/15 opacity-75 hover:border-[#173D2B]/50 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${productName} ${idx + 1}`}
                  className="h-16 w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
