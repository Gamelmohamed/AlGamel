import type { Locale } from './i18n';

export type ProductCategory = 'fruits' | 'vegetables';
export type AvailabilityStatus = 'in_season' | 'upcoming' | 'off_season';

export interface LocalizedText {
  en: string;
  ar: string;
  ru: string;
}

export interface Product {
  slug: string;
  category: ProductCategory;
  image: string;
  gallery?: string[];
  seasonMonths: number[]; // 1..12
  availability: AvailabilityStatus;
  name: LocalizedText;
  shortDesc: LocalizedText;
  varieties: LocalizedText;
  seasonLabel: LocalizedText;
  specifications: LocalizedText;
  packaging: LocalizedText;
  moq: LocalizedText;
  shipping: LocalizedText;
  calibers: LocalizedText;
  storageTemp: string;
  containerLoad: LocalizedText;
  seoTitle: LocalizedText;
}

export const DEFAULT_PRODUCTS: Product[] = [
  {
    slug: 'oranges',
    category: 'fruits',
    image: '/images/products/orange-valencia.webp',
    gallery: [
      '/images/products/orange-valencia.webp',
      '/images/products/orange2.avif',
      '/images/products/orange-bulk.webp',
      '/images/products/orange-single.webp',
      '/images/products/orange-tree.webp',
      '/images/products/orange-halves.webp',
      '/images/products/orange-harvest.webp',
      '/images/products/orange-carton.webp',
    ],
    seasonMonths: [11, 12, 1, 2, 3, 4, 5],
    availability: 'in_season',
    name: {
      en: 'Egyptian Oranges',
      ar: 'البرتقال المصري',
      ru: 'Египетские апельсины',
    },
    shortDesc: {
      en: 'Export-grade Navel and Valencia oranges with high juice content, uniform color, and strong transit durability.',
      ar: 'برتقال بسره وفالنسيا للتصدير بنسبة عصير عالية ولون متجانس وقدرة ممتازة على تحمل الشحن.',
      ru: 'Экспортные апельсины сортов Навел и Валенсия с высоким содержанием сока и отличной лежкостью.',
    },
    varieties: {
      en: 'Navel (Nov–Feb) / Valencia (Jan–May)',
      ar: 'أبو سرة (نوفمبر–فبراير) / فالنسيا (يناير–مايو)',
      ru: 'Навел (ноя–фев) / Валенсия (янв–май)',
    },
    seasonLabel: {
      en: 'November – May',
      ar: 'نوفمبر – مايو',
      ru: 'Ноябрь – Май',
    },
    specifications: {
      en: 'Bright orange skin, Brix 10–12%, washed, waxed, and graded to international export tolerances.',
      ar: 'قشرة برتقالية زاهية، نسبة سكر 10–12%، مغسول ومشمع ومفرز وفق مواصفات التصدير الدولية.',
      ru: 'Ярко-оранжевая кожура, Brix 10–12%, мойка, воскование и калибровка по экспортным стандартам.',
    },
    packaging: {
      en: '15 kg Telescopic Carton / 15 kg Open-Top Carton / 10 kg Carton / 800 kg Bins',
      ar: 'كرتون تلسكوبي 15 كجم / كرتون مفتوح 15 كجم / كرتون 10 كجم / صناديق كبيرة 800 كجم',
      ru: 'Гофрокороб телескопический 15 кг / Open-Top 15 кг / Короб 10 кг / Биг-боксы 800 кг',
    },
    moq: {
      en: '1x 40ft Reefer Container (~24–25 MT)',
      ar: 'حاوية مبردة 40 قدم (~24–25 طن متري)',
      ru: '1x 40ft рефконтейнер (~24–25 тонн)',
    },
    shipping: {
      en: 'Sea Reefer (40ft HC) & Refrigerated Land Freight',
      ar: 'شحن بحري مبرد (40 قدم) وشحن بري مبرد',
      ru: 'Морской рефконтейнер (40ft HC) и авторефрижератор',
    },
    calibers: {
      en: 'Counts 48 / 56 / 64 / 72 / 80 / 88 / 100 / 113',
      ar: 'مقاسات 48 / 56 / 64 / 72 / 80 / 88 / 100 / 113',
      ru: 'Калибры 48 / 56 / 64 / 72 / 80 / 88 / 100 / 113',
    },
    storageTemp: '+4°C to +6°C',
    containerLoad: {
      en: '1,560 – 1,680 Cartons (15 kg) on 20 Pallets',
      ar: '1,560 – 1,680 كرتونة (15 كجم) على 20 باليتة',
      ru: '1 560 – 1 680 коробов (15 кг) на 20 паллетах',
    },
    seoTitle: {
      en: 'Egyptian Fresh Oranges Exporter — Navel & Valencia | AL-GAMEL',
      ar: 'تصدير البرتقال المصري الطازج — فالنسيا وأبو سرة | آل جميل',
      ru: 'Экспорт египетских апельсинов Навел и Валенсия | AL-GAMEL',
    },
  },
  {
    slug: 'mangoes',
    category: 'fruits',
    image: '/images/products/keet1.jpg',
    gallery: ['/images/products/keet1.jpg', '/images/products/naaomy2.jpg'],
    seasonMonths: [7, 8, 9, 10, 11],
    availability: 'off_season',
    name: {
      en: 'Egyptian Mangoes',
      ar: 'المانجو المصرية',
      ru: 'Египетское манго',
    },
    shortDesc: {
      en: 'Aromatic Egyptian mangoes including Keitt, Naomi, and Owaisi, selected at optimal maturity for sea and air/land export.',
      ar: 'مانجو مصرية فاخرة تشمل كيت ونعومي وعويس، مقطوفة في درجة النضج المثالية للتصدير.',
      ru: 'Ароматное египетское манго сортов Кейтт, Наоми и Овайси оптимальной зрелости для экспорта.',
    },
    varieties: {
      en: 'Keitt / Naomi / Owaisi',
      ar: 'كيت / نعومي / عويس',
      ru: 'Кейтт / Наоми / Овайси',
    },
    seasonLabel: {
      en: 'July – November',
      ar: 'يوليو – نوفمبر',
      ru: 'Июль – Ноябрь',
    },
    specifications: {
      en: 'Rich flavor, fiber-balanced flesh, clean skin, pre-cooled immediately post-harvest.',
      ar: 'نكهة غنية، لحم متماسك، قشرة نظيفة، مع تبريد مسبق سريع بعد القطف.',
      ru: 'Насыщенный вкус, плотная мякоть, чистая кожура, быстрое охлаждение после сбора.',
    },
    packaging: {
      en: '4 kg / 5 kg Single-Layer Export Carton with Protective Foam Netting',
      ar: 'كرتون تصدير طبقة واحدة 4 كجم / 5 كجم مع شبكة حماية',
      ru: 'Однослойный экспортный короб 4 кг / 5 кг с защитной сеткой',
    },
    moq: {
      en: '1x Refrigerated Truck / 1x 40ft Reefer (Sea for Keitt)',
      ar: 'شاحنة مبردة / حاوية 40 قدم (شحن بحري لصنف كيت)',
      ru: '1x авторефрижератор / 1x 40ft рефконтейнер (сорт Кейтт)',
    },
    shipping: {
      en: 'Refrigerated Land Freight (GCC) & Sea Reefer (Keitt)',
      ar: 'شحن بري مبرد (للخليج) وشحن بحري مبرد (كيت)',
      ru: 'Авторефрижератор и морской рефконтейнер (Кейтт)',
    },
    calibers: {
      en: 'Counts 6 / 7 / 8 / 9 / 10 / 12 per 4–5 kg carton',
      ar: 'أحجام 6 / 7 / 8 / 9 / 10 / 12 ثمرة في الكرتونة',
      ru: 'Калибры 6 / 7 / 8 / 9 / 10 / 12 плодов в коробе',
    },
    storageTemp: '+10°C to +12°C',
    containerLoad: {
      en: '~3,800 – 4,200 Cartons (5 kg)',
      ar: 'حوالي 3,800 – 4,200 كرتونة (5 كجم)',
      ru: '~3 800 – 4 200 коробов (5 кг)',
    },
    seoTitle: {
      en: 'Egyptian Mango Export Company — Keitt, Naomi, Owaisi | AL-GAMEL',
      ar: 'تصدير المانجو المصرية — كيت ونعومي وعويس | آل جميل',
      ru: 'Экспорт египетского манго Кейтт и Наоми | AL-GAMEL',
    },
  },
  {
    slug: 'grapes',
    category: 'fruits',
    image: '/images/products/grapes-crimson-cluster.webp',
    gallery: [
      '/images/products/grapes-crimson-cluster.webp',
      '/images/products/grapes-flame-main.webp',
      '/images/products/grapes-vineyard-canopy.webp',
      '/images/products/grapes-vine-closeup.webp',
    ],
    seasonMonths: [5, 6, 7, 8, 9],
    availability: 'off_season',
    name: {
      en: 'Egyptian Grapes',
      ar: 'العنب المصري',
      ru: 'Египетский виноград',
    },
    shortDesc: {
      en: 'Early-season seedless table grapes — Flame, Superior, Black, and Crimson — packed in punnets or loose pouches.',
      ar: 'عنب مائدة مبكر خالٍ من البذور (فليم، سوبيريور، بلاك، كريمسون) معبأ في عبوات بانيت أو أكياس.',
      ru: 'Ранний бескосточковый столовый виноград (Флейм, Супериор, Блэк, Кримсон) в пинетках и пакетах.',
    },
    varieties: {
      en: 'Flame Seedless / Superior / Black / Crimson',
      ar: 'فليم / سوبيريور / بلاك / كريمسون',
      ru: 'Флейм Сидлис / Супериор / Блэк / Кримсон',
    },
    seasonLabel: {
      en: 'May – September',
      ar: 'مايو – سبتمبر',
      ru: 'Май – Сентябрь',
    },
    specifications: {
      en: 'Crisp berries, Brix ≥ 16%, SO2 pads included for cold-chain freshness preservation.',
      ar: 'حبات متماسكة، نسبة سكر ≥ 16%، مزود بأوراق SO2 للحفاظ على الطزاجة أثناء الشحن.',
      ru: 'Хрустящие ягоды, Brix ≥ 16%, вкладыши SO2 для сохранности при транспортировке.',
    },
    packaging: {
      en: '4.5 kg / 5 kg Carton (10x500g Punnets or Carry Bags)',
      ar: 'كرتون 4.5 كجم / 5 كجم (10 عبوات × 500 جم أو أكياس)',
      ru: 'Короб 4.5 кг / 5 кг (10 пинеток по 500 г или пакеты)',
    },
    moq: {
      en: '1x 40ft Reefer Container (~14–16 MT)',
      ar: 'حاوية مبردة 40 قدم (~14–16 طن متري)',
      ru: '1x 40ft рефконтейнер (~14–16 тонн)',
    },
    shipping: {
      en: 'Sea Reefer (40ft HC) & Refrigerated Land Freight',
      ar: 'شحن بحري مبرد وشحن بري مبرد',
      ru: 'Морской рефконтейнер и авторефрижератор',
    },
    calibers: {
      en: 'Berry diameter 16–20+ mm depending on variety',
      ar: 'قطر الحبة 16–20+ مم حسب الصنف',
      ru: 'Диаметр ягоды 16–20+ мм в зависимости от сорта',
    },
    storageTemp: '0°C to +1°C',
    containerLoad: {
      en: '~3,000 – 3,200 Cartons (4.5 / 5 kg)',
      ar: 'حوالي 3,000 – 3,200 كرتونة (4.5 / 5 كجم)',
      ru: '~3 000 – 3 200 коробов (4.5 / 5 кг)',
    },
    seoTitle: {
      en: 'Fresh Grapes from Egypt — Flame, Superior, Crimson | AL-GAMEL',
      ar: 'تصدير العنب المصري الطازج | آل جميل',
      ru: 'Свежий виноград из Египта — Флейм, Супериор, Кримсон | AL-GAMEL',
    },
  },
  {
    slug: 'pomegranates',
    category: 'fruits',
    image: '/images/products/pomegranate.webp',
    seasonMonths: [8, 9, 10, 11],
    availability: 'upcoming',
    name: {
      en: 'Egyptian Pomegranates',
      ar: 'الرمان المصري',
      ru: 'Египетский гранат',
    },
    shortDesc: {
      en: 'Deep-red Egyptian pomegranates (Wonderful & 116) with juicy arils and strong outer rind suited for long transit.',
      ar: 'رمان مصري أحمر داكن بأعلى جودة حبوب وقشرة متينة تتحمل النقل البحري لمسافات طويلة.',
      ru: 'Темно-красный египетский гранат (Вандерфул и 116) с сочными зернами и плотной кожурой.',
    },
    varieties: {
      en: 'Wonderful / 116 (Subject to seasonal availability)',
      ar: 'واندرفول / 116 (حسب التوافر الموسمي)',
      ru: 'Вандерфул / 116 (по сезонной доступности)',
    },
    seasonLabel: {
      en: 'August – November',
      ar: 'أغسطس – نوفمبر',
      ru: 'Август – Ноябрь',
    },
    specifications: {
      en: 'Deep ruby arils, balanced sweet-tart flavor, clean crack-free outer skin.',
      ar: 'حبات حمراء ياقوتية، طعم متوازن، قشرة نظيفة خالية من التشققات.',
      ru: 'Рубиновые зерна, сбалансированный вкус, чистая кожура без трещин.',
    },
    packaging: {
      en: '3.5 kg / 4 kg / 5 kg Open-Top Export Carton',
      ar: 'كرتون تصدير مفتوح 3.5 كجم / 4 كجم / 5 كجم',
      ru: 'Экспортный короб Open-Top 3.5 кг / 4 кг / 5 кг',
    },
    moq: {
      en: '1x 40ft Reefer Container (~18–20 MT)',
      ar: 'حاوية مبردة 40 قدم (~18–20 طن متري)',
      ru: '1x 40ft рефконтейнер (~18–20 тонн)',
    },
    shipping: {
      en: 'Sea Reefer & Refrigerated Land Freight',
      ar: 'شحن بحري مبرد وشحن بري مبرد',
      ru: 'Морской рефконтейнер и авторефрижератор',
    },
    calibers: {
      en: 'Counts 6 / 7 / 8 / 9 / 10 / 12 per carton',
      ar: 'أحجام 6 / 7 / 8 / 9 / 10 / 12 ثمرة في الكرتونة',
      ru: 'Калибры 6 / 7 / 8 / 9 / 10 / 12 плодов в коробе',
    },
    storageTemp: '+5°C to +7°C',
    containerLoad: {
      en: '~4,400 – 4,800 Cartons (4 kg)',
      ar: 'حوالي 4,400 – 4,800 كرتونة (4 كجم)',
      ru: '~4 400 – 4 800 коробов (4 кг)',
    },
    seoTitle: {
      en: 'Egyptian Pomegranates Exporter — Fresh Produce | AL-GAMEL',
      ar: 'تصدير الرمان المصري الطازج | آل جميل',
      ru: 'Экспорт египетского граната | AL-GAMEL',
    },
  },
  {
    slug: 'potatoes',
    category: 'vegetables',
    image: '/images/products/potato.jpg',
    seasonMonths: [1, 2, 3, 4, 5, 6],
    availability: 'in_season',
    name: {
      en: 'Egyptian Potatoes',
      ar: 'البطاطس المصرية',
      ru: 'Египетский картофель',
    },
    shortDesc: {
      en: 'Table and processing Egyptian potatoes (Spunta, Cara, Hermes, Lady Rosetta) grown in clean desert soil.',
      ar: 'بطاطس مائدة وتصنيع مصرية (سبونتا، كارا، هيرمز، ليدي روزيتا) مزروعة في تربة صحراوية نظيفة.',
      ru: 'Столовый и перерабатываемый египетский картофель (Спунта, Кара, Гермес, Леди Розетта) с песчаных почв.',
    },
    varieties: {
      en: 'Spunta / Cara / Hermes / Lady Rosetta (per buyer spec)',
      ar: 'سبونتا / كارا / هيرمز / ليدي روزيتا (حسب المواصفات)',
      ru: 'Спунта / Кара / Гермес / Леди Розетта (по спецификации)',
    },
    seasonLabel: {
      en: 'January – June',
      ar: 'يناير – يونيو',
      ru: 'Январь – Июнь',
    },
    specifications: {
      en: 'Firm skin, low soil residue (brushed or washed), free from brown rot and mechanical cuts.',
      ar: 'قشرة متماسكة، نظيفة (مفرشة أو مغسولة)، خالية من العفن البني والجروح الميكانيكية.',
      ru: 'Плотная кожура, очистка щетками или мойка, отсутствие болезней и повреждений.',
    },
    packaging: {
      en: '10 kg / 20 kg / 25 kg Mesh Bags / 1,250 kg Jumbo Bags',
      ar: 'شيكارة شبك 10 كجم / 20 كجم / 25 كجم / جامبو باج 1,250 كجم',
      ru: 'Сетка 10 кг / 20 кг / 25 кг / Биг-бэги 1 250 кг',
    },
    moq: {
      en: '1x 40ft Reefer Container (~26–28 MT)',
      ar: 'حاوية مبردة 40 قدم (~26–28 طن متري)',
      ru: '1x 40ft рефконтейнер (~26–28 тонн)',
    },
    shipping: {
      en: 'Sea Reefer (40ft HC) & Land Freight',
      ar: 'شحن بحري مبرد وشحن بري',
      ru: 'Морской рефконтейнер и автодоставка',
    },
    calibers: {
      en: '45–85 mm (Table) / 40–70 mm (Processing)',
      ar: '45–85 مم (مائدة) / 40–70 مم (تصنيع)',
      ru: '45–85 мм (столовый) / 40–70 мм (чипсовый)',
    },
    storageTemp: '+6°C to +8°C',
    containerLoad: {
      en: '~1,080 – 1,120 Bags (25 kg) or 20 Jumbo Bags',
      ar: 'حوالي 1,080 – 1,120 شيكارة (25 كجم) أو 20 جامبو باج',
      ru: '~1 080 – 1 120 сеток (25 кг) или 20 биг-бэгов',
    },
    seoTitle: {
      en: 'Egyptian Potatoes Exporter — Table & Processing | AL-GAMEL',
      ar: 'تصدير البطاطس المصرية — مائدة وتصنيع | آل جميل',
      ru: 'Экспорт египетского картофеля оптом | AL-GAMEL',
    },
  },
  {
    slug: 'onions',
    category: 'vegetables',
    image: '/images/products/onion.jpg',
    seasonMonths: [4, 5, 6, 7, 8, 9],
    availability: 'off_season',
    name: {
      en: 'Egyptian Onions',
      ar: 'البصل المصري',
      ru: 'Египетский лук',
    },
    shortDesc: {
      en: 'Well-cured Golden and Red Egyptian onions with tight dry outer skins and long storage stability.',
      ar: 'بصل مصري ذهبي وأحمر مجفف جيداً بقشرة خارجية متماسكة وقدرة تخزين عالية.',
      ru: 'Хорошо просушенный золотистый и красный египетский лук с плотной чешуей и длительным сроком хранения.',
    },
    varieties: {
      en: 'Golden Yellow / Red Onions (per buyer spec)',
      ar: 'بصل ذهبي أصفر / بصل أحمر (حسب المواصفات)',
      ru: 'Золотистый желтый / Красный лук (по спецификации)',
    },
    seasonLabel: {
      en: 'April – September',
      ar: 'أبريل – سبتمبر',
      ru: 'Апрель – Сентябрь',
    },
    specifications: {
      en: 'Firm bulbs, properly cured necks, dry outer skin, sorted by diameter.',
      ar: 'بصيلات صلبة، عنق جاف ومغلق، قشرة خارجية سليمة، مفرز حسب القطر.',
      ru: 'Плотные луковицы, хорошо просушенная шейка, калибровка по диаметру.',
    },
    packaging: {
      en: '10 kg / 20 kg / 25 kg Mesh Bags / 1,000 kg Jumbo Bags',
      ar: 'شيكارة شبك 10 كجم / 20 كجم / 25 كجم / جامبو باج 1,000 كجم',
      ru: 'Сетка 10 кг / 20 кг / 25 кг / Биг-бэги 1 000 кг',
    },
    moq: {
      en: '1x 40ft Reefer Container (~25–28 MT)',
      ar: 'حاوية مبردة 40 قدم (~25–28 طن متري)',
      ru: '1x 40ft рефконтейнер (~25–28 тонн)',
    },
    shipping: {
      en: 'Sea Reefer / Ventilated Container & Land Freight',
      ar: 'شحن بحري مبرد أو مهوى وشحن بري',
      ru: 'Морской рефконтейнер / вентилируемый контейнер',
    },
    calibers: {
      en: '40–60 mm / 50–70 mm / 60–80+ mm',
      ar: '40–60 مم / 50–70 مم / 60–80+ مم',
      ru: '40–60 мм / 50–70 мм / 60–80+ мм',
    },
    storageTemp: '+2°C to +4°C (or ambient ventilated)',
    containerLoad: {
      en: '~1,040 – 1,120 Bags (25 kg)',
      ar: 'حوالي 1,040 – 1,120 شيكارة (25 كجم)',
      ru: '~1 040 – 1 120 сеток (25 кг)',
    },
    seoTitle: {
      en: 'Egyptian Red & Golden Onions Supplier | AL-GAMEL',
      ar: 'تصدير البصل المصري الأحمر والذهبي | آل جميل',
      ru: 'Экспорт египетского лука оптом | AL-GAMEL',
    },
  },
  {
    slug: 'garlic',
    category: 'vegetables',
    image: '/images/products/Garlic.jpg',
    seasonMonths: [2, 3, 4, 5, 6],
    availability: 'in_season',
    name: {
      en: 'Egyptian Garlic',
      ar: 'الثوم المصري',
      ru: 'Египетский чеснок',
    },
    shortDesc: {
      en: 'Fresh green and dry cured Egyptian white and red garlic with strong aroma and tight cloves.',
      ar: 'ثوم مصري أبيض وأحمر طازج ومجفف برائحة قوية وفصوص متماسكة.',
      ru: 'Свежий и сухой египетский белый и красный чеснок с насыщенным ароматом.',
    },
    varieties: {
      en: 'Egyptian White / Red (Purple) Garlic — Fresh & Dry',
      ar: 'ثوم بلدي أبيض / أحمر (طازج ومجفف)',
      ru: 'Белый / Красный (фиолетовый) чеснок — свежий и сухой',
    },
    seasonLabel: {
      en: 'February – June',
      ar: 'فبراير – يونيو',
      ru: 'Февраль – Июнь',
    },
    specifications: {
      en: 'Clean trimmed roots and stems, uniform head size, free from mold or sprouting.',
      ar: 'جذور وسيقان مقصوصة بنظافة، أحجام متجانسة، خالٍ من العفن أو التزريع.',
      ru: 'Аккуратно обрезанные корни, однородный калибр, без плесени и прорастания.',
    },
    packaging: {
      en: '5 kg / 10 kg Carton or Mesh Bags',
      ar: 'كرتون أو شيكارة شبك 5 كجم / 10 كجم',
      ru: 'Короб или сетка 5 кг / 10 кг',
    },
    moq: {
      en: '1x 40ft Reefer Container (~20–24 MT)',
      ar: 'حاوية مبردة 40 قدم (~20–24 طن متري)',
      ru: '1x 40ft рефконтейнер (~20–24 тонны)',
    },
    shipping: {
      en: 'Sea Reefer & Refrigerated Land Freight',
      ar: 'شحن بحري مبرد وشحن بري مبرد',
      ru: 'Морской рефконтейнер и авторефрижератор',
    },
    calibers: {
      en: '45–50 mm / 50–55 mm / 55–65 mm',
      ar: '45–50 مم / 50–55 مم / 55–65 مم',
      ru: '45–50 мм / 50–55 мм / 55–65 мм',
    },
    storageTemp: '0°C to +2°C',
    containerLoad: {
      en: '~2,200 – 2,400 Cartons (10 kg)',
      ar: 'حوالي 2,200 – 2,400 كرتونة (10 كجم)',
      ru: '~2 200 – 2 400 коробов (10 кг)',
    },
    seoTitle: {
      en: 'Egyptian Garlic Exporter — Fresh & Dry | AL-GAMEL',
      ar: 'تصدير الثوم المصري الطازج والمجفف | آل جميل',
      ru: 'Экспорт египетского чеснока | AL-GAMEL',
    },
  },
  {
    slug: 'sweet-potatoes',
    category: 'vegetables',
    image: '/images/products/sweetPotato.jpg',
    seasonMonths: [7, 8, 9, 10, 11, 12, 1, 2],
    availability: 'in_season',
    name: {
      en: 'Egyptian Sweet Potatoes',
      ar: 'البطاطا الحلوة المصرية',
      ru: 'Египетский батат',
    },
    shortDesc: {
      en: 'Beauregard & Bellevue orange-flesh sweet potatoes, washed and cured for European and Gulf markets.',
      ar: 'بطاطا حلوة برتقالية اللب (بوريجارد وبيلفيو) مغسولة ومجهزة للأسواق الأوروبية والخليجية.',
      ru: 'Сладкий батат с оранжевой мякотью (Борегард и Бельвю), мытый и калиброванный для экспорта.',
    },
    varieties: {
      en: 'Beauregard / Bellevue (Orange Flesh)',
      ar: 'بوريجارد / بيلفيو (لب برتقالي)',
      ru: 'Борегард / Бельвю (оранжевая мякоть)',
    },
    seasonLabel: {
      en: 'July – February',
      ar: 'يوليو – فبراير',
      ru: 'Июль – Февраль',
    },
    specifications: {
      en: 'Washed, cured, uniform tapered shape, high sweetness and smooth skin.',
      ar: 'مغسولة ومعالجة، شكل متناسق، حلاوة عالية وقشرة ناعمة.',
      ru: 'Мытый, ровной формы, высокая сладость и гладкая кожура.',
    },
    packaging: {
      en: '6 kg / 10 kg Export Carton (L1 / M / S grades)',
      ar: 'كرتون تصدير 6 كجم / 10 كجم (تدريج L1 / M / S)',
      ru: 'Экспортный короб 6 кг / 10 кг (калибры L1 / M / S)',
    },
    moq: {
      en: '1x 40ft Reefer Container (~22–24 MT)',
      ar: 'حاوية مبردة 40 قدم (~22–24 طن متري)',
      ru: '1x 40ft рефконтейнер (~22–24 тонны)',
    },
    shipping: {
      en: 'Sea Reefer (40ft HC) & Refrigerated Land Freight',
      ar: 'شحن بحري مبرد وشحن بري مبرد',
      ru: 'Морской рефконтейнер и авторефрижератор',
    },
    calibers: {
      en: 'S (150–300g) / M (300–450g) / L1 (450–600g) / L2 (600–900g)',
      ar: 'S (150–300جم) / M (300–450جم) / L1 (450–600جم) / L2 (600–900جم)',
      ru: 'S (150–300г) / M (300–450г) / L1 (450–600г) / L2 (600–900г)',
    },
    storageTemp: '+12°C to +14°C',
    containerLoad: {
      en: '~3,600 – 3,800 Cartons (6 kg)',
      ar: 'حوالي 3,600 – 3,800 كرتونة (6 كجم)',
      ru: '~3 600 – 3 800 коробов (6 кг)',
    },
    seoTitle: {
      en: 'Egyptian Sweet Potatoes Exporter — Beauregard | AL-GAMEL',
      ar: 'تصدير البطاطا الحلوة المصرية | آل جميل',
      ru: 'Экспорт египетского батата Борегард | AL-GAMEL',
    },
  },
];

export function getLocalized(text: LocalizedText, locale: Locale): string {
  return text[locale] || text.en;
}
