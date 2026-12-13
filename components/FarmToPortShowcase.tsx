import { PlayCircle } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import type { Locale } from '@/lib/i18n';

interface FarmToPortShowcaseProps {
  locale: Locale;
}

const CONTENT = {
  en: {
    eyebrow: 'FROM FARM TO PORT',
    title: 'Inside Our Egyptian Harvest, Packing & Loading Operations',
    subtitle:
      'Every export order follows a disciplined cold-chain journey—from hand-picking in sunlit Egyptian citrus orchards to hygienic grading and reefer container loading.',
    stages: [
      {
        step: '01',
        image: '/images/farm-harvest.webp',
        title: 'Careful Field Harvesting',
        desc: 'Experienced farm teams hand-pick ripe Egyptian oranges at peak Brix maturity into clean harvest crates.',
      },
      {
        step: '02',
        image: '/images/packing-station.webp',
        title: 'Washing, Sorting & Export Packing',
        desc: 'Hygienic washing, sizing, and grading on modern lines into ventilated export-grade cartons.',
      },
      {
        step: '03',
        image: '/images/export-loading.webp',
        title: 'Reefer Truck & Container Loading',
        desc: 'Palletized, pre-cooled shipments loaded directly into refrigerated reefer containers bound for global ports.',
      },
    ],
    videoBadge: 'EGYPTIAN ORANGE FARMS VIDEO',
    videoTitle: 'See How Egyptian Oranges Are Harvested for Global Markets',
    videoDesc:
      'Take a closer look at Egypt’s large-scale citrus orchards—the origin behind our Valencia and Navel orange supply across Europe, Russia, the Gulf, and Africa.',
    youtubeCta: 'Visit AL-GAMEL on YouTube',
  },
  ar: {
    eyebrow: 'من الحقل إلى الميناء',
    title: 'جولة داخل عمليات الجمع والفرز والتحميل في مصر',
    subtitle:
      'تمر كل شحنة تصدير بسلسلة منضبطة تبدأ بالجمع اليدوي الدقيق من مزارع البرتقال المصرية، مروراً بالفرز والتعبئة في المحطات المعتمدة وحتى التحميل في الحاويات المبردة.',
    stages: [
      {
        step: '01',
        image: '/images/farm-harvest.webp',
        title: 'الجمع اليدوي من المزارع المصرية',
        desc: 'فرق عمل متخصصة تجمع ثمار البرتقال الناضجة بعناية في صناديق حصاد نظيفة في التوقيت الأمثل للموسم.',
      },
      {
        step: '02',
        image: '/images/packing-station.webp',
        title: 'الغسيل والفرز والتعبئة للتصدير',
        desc: 'خطوط فرز وتدريج حديثة تضمن تجانس المقاسات وجودة التعبئة داخل كراتين تصدير مطابقة للمواصفات الدولية.',
      },
      {
        step: '03',
        image: '/images/export-loading.webp',
        title: 'التحميل في الشاحنات والحاويات المبردة',
        desc: 'تحميل الباليتات المبردة والمربوطة بإحكام مباشرة داخل حاويات التبريد (Reefer) المتجهة لموانئ التصدير.',
      },
    ],
    videoBadge: 'فيديو مزارع البرتقال المصرية',
    videoTitle: 'شاهد مزارع البرتقال المصرية وموسم الحصاد للتصدير',
    videoDesc:
      'نظرة حية على مزارع الموالح المصرية الكبرى التي ننطلق منها لتوريد البرتقال الفالنسيا والبصرة إلى أسواق أوروبا وروسيا والخليج وإفريقيا.',
    youtubeCta: 'شاهد قناة آل جميل على يوتيوب',
  },
  ru: {
    eyebrow: 'ОТ ПОЛЯ ДО ПОРТА',
    title: 'Сбор урожая, сортировка и отгрузка из Египта',
    subtitle:
      'Каждая экспортная партия проходит строгий контроль: от ручного сбора в египетских цитрусовых садах до гигиеничной упаковки и погрузки в рефрижераторные контейнеры.',
    stages: [
      {
        step: '01',
        image: '/images/farm-harvest.webp',
        title: 'Бережный ручной сбор в саду',
        desc: 'Опытные бригады вручную собирают спелые египетские апельсины в чистые ящики на пике зрелости.',
      },
      {
        step: '02',
        image: '/images/packing-station.webp',
        title: 'Мойка, калибровка и упаковка',
        desc: 'Современные линии сортировки гарантируют точный калибр и экспортное качество каждой коробки.',
      },
      {
        step: '03',
        image: '/images/export-loading.webp',
        title: 'Погрузка в рефрижераторы',
        desc: 'Охлажденные паллеты загружаются напрямую в рефрижераторные контейнеры для отправки в мировые порты.',
      },
    ],
    videoBadge: 'ВИДЕО ЕГИПЕТСКИХ АПЕЛЬСИНОВЫХ САДОВ',
    videoTitle: 'Как собирают египетские апельсины для мирового экспорта',
    videoDesc:
      'Взгляните на масштабные цитрусовые плантации Египта — источник наших поставок апельсинов Валенсия и Навел.',
    youtubeCta: 'Канал AL-GAMEL на YouTube',
  },
} as const;

export default function FarmToPortShowcase({ locale }: FarmToPortShowcaseProps) {
  const t = CONTENT[locale];

  return (
    <section className="bg-[#173D2B] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
            {t.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{t.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">{t.subtitle}</p>
        </div>

        {/* 3-Stage Field to Port Photo Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.stages.map((stage) => (
            <div
              key={stage.step}
              className="group overflow-hidden rounded-2xl border border-white/15 bg-[#0F291D]/60 shadow-lg transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={stage.image}
                  alt={stage.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute start-3 top-3 rounded-lg bg-[#173D2B]/90 px-2.5 py-1 text-xs font-extrabold tracking-wider text-[#C6A15B] ring-1 ring-[#C6A15B]/50 backdrop-blur-sm">
                  {stage.step}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-white">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{stage.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Egyptian Orange Farms Videos (YouTube Shorts) */}
        <div className="mt-12 grid items-center gap-8 rounded-3xl border border-[#C6A15B]/30 bg-[#0F291D]/75 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {COMPANY.farmVideoIds.map((videoId, index) => (
                <div
                  key={videoId}
                  className="mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border border-[#C6A15B]/35 bg-black shadow-xl"
                >
                  <div className="relative aspect-[9/16] w-full">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
                      title={`${t.videoTitle} ${index + 1}`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/45 bg-[#173D2B] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
              <PlayCircle className="h-4 w-4" />
              <span>{t.videoBadge}</span>
            </div>
            <h3 className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
              {t.videoTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">{t.videoDesc}</p>
            <a
              href={COMPANY.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#C6A15B] px-5 py-2.5 text-sm font-bold text-[#173D2B] transition-colors hover:bg-[#B38E48]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>{t.youtubeCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
