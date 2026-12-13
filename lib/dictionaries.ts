import type { Locale } from './i18n';

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    quality: string;
    logistics: string;
    contact: string;
    rfq: string;
    admin: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaProducts: string;
    ctaQuote: string;
    badge1: string;
    badge2: string;
    badge3: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    cta: string;
  };
  featured: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    viewSpecs: string;
    inSeason: string;
    upcoming: string;
    offSeason: string;
    origin: string;
    egypt: string;
    seasonLabel: string;
  };
  seasonality: {
    eyebrow: string;
    title: string;
    subtitle: string;
    productCol: string;
    months: string[];
    legendIn: string;
    legendOff: string;
    note: string;
  };
  whyUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      num: string;
      title: string;
      desc: string;
    }[];
  };
  markets: {
    eyebrow: string;
    title: string;
    subtitle: string;
    regions: {
      name: string;
      desc: string;
    }[];
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    btnQuote: string;
    btnWhatsapp: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    storyP3: string;
    missionTitle: string;
    missionDesc: string;
    visionTitle: string;
    visionDesc: string;
    principlesTitle: string;
    principles: {
      title: string;
      desc: string;
    }[];
    transparencyTitle: string;
    transparencyDesc: string;
    engagementsEyebrow: string;
    engagementsTitle: string;
    engagementsEventBadge: string;
    engagementsHeadline: string;
    engagementsDesc: string;
    engagementsCaption: string;
  };
  productsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterFruits: string;
    filterVegetables: string;
    filterInSeason: string;
    emptyState: string;
    varietiesLabel: string;
    moqLabel: string;
    requestQuote: string;
  };
  productDetail: {
    backToCatalog: string;
    originLabel: string;
    seasonLabel: string;
    varietiesLabel: string;
    specsLabel: string;
    packagingLabel: string;
    moqLabel: string;
    shippingLabel: string;
    caliberLabel: string;
    tempLabel: string;
    containerLoadLabel: string;
    whatsappBtn: string;
    whatsappPrefill: string;
    rfqHeading: string;
    rfqSubheading: string;
  };
  qualityPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: {
      title: string;
      desc: string;
    }[];
    checklistTitle: string;
    checklist: string[];
    noteTitle: string;
    noteDesc: string;
  };
  logisticsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modesTitle: string;
    modes: {
      title: string;
      desc: string;
      details: string[];
    }[];
    incotermsTitle: string;
    incoterms: {
      term: string;
      desc: string;
    }[];
    docsTitle: string;
    docs: string[];
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    emailLabel: string;
    whatsappLabel: string;
    locationLabel: string;
    locationValue: string;
    hoursLabel: string;
    hoursValue: string;
  };
  rfqForm: {
    title: string;
    subtitle: string;
    fullName: string;
    fullNamePh: string;
    companyName: string;
    companyNamePh: string;
    email: string;
    emailPh: string;
    country: string;
    countryPh: string;
    whatsapp: string;
    whatsappPh: string;
    product: string;
    productPh: string;
    quantity: string;
    quantityPh: string;
    packaging: string;
    packagingPh: string;
    destinationPort: string;
    destinationPortPh: string;
    deliveryDate: string;
    additionalNotes: string;
    additionalNotesPh: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successDesc: string;
    refLabel: string;
    submitAnother: string;
    errorGeneric: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    productsTitle: string;
    contactTitle: string;
    rights: string;
    positioning: string;
  };
}

const en: Dictionary = {
  meta: {
    title: 'AL-GAMEL | Egyptian Agricultural Exports — Fresh Produce Supplier',
    description:
      'AL-GAMEL is an Egyptian agricultural export company supplying fresh oranges, mangoes, grapes, pomegranates, potatoes, onions, garlic, and sweet potatoes to international markets.',
  },
  nav: {
    home: 'Home',
    about: 'About Us',
    products: 'Our Products',
    quality: 'Quality & Sourcing',
    logistics: 'Export & Logistics',
    contact: 'Contact Us',
    rfq: 'Request a Quote',
    admin: 'Admin',
  },
  hero: {
    eyebrow: 'EGYPTIAN AGRICULTURAL EXPORTS',
    headline: "From Egypt's Finest Harvests to Global Markets.",
    subheadline:
      'Reliable sourcing. Consistent quality. Committed delivery for international importers, wholesalers, and food trading companies.',
    ctaProducts: 'Explore Products',
    ctaQuote: 'Request a Quote',
    badge1: 'Seasonal Export Accuracy',
    badge2: 'Sea Reefer & Land Freight',
    badge3: 'B2B Bulk Supply',
  },
  intro: {
    eyebrow: 'WHO WE ARE',
    title: 'Connecting Egyptian Agriculture with International Trade.',
    p1: 'AL-GAMEL is an Egyptian agricultural export company dedicated to connecting the quality of Egyptian produce with international markets.',
    p2: 'We work closely with trusted agricultural partners and packing stations to supply fresh fruits and vegetables that match buyer specifications, packaging standards, and delivery schedules.',
    cta: 'Read Our Story',
  },
  featured: {
    eyebrow: 'EXPORT PORTFOLIO',
    title: 'Core Egyptian Agricultural Products',
    subtitle:
      'Structured B2B supply aligned with Egypt’s natural harvest calendar. Select a product to inspect varieties, packaging, and container load details.',
    viewAll: 'View Full Catalog',
    viewSpecs: 'Specifications & RFQ',
    inSeason: 'In Season',
    upcoming: 'Upcoming Season',
    offSeason: 'Off Season',
    origin: 'Origin',
    egypt: 'Egypt',
    seasonLabel: 'Export Season',
  },
  seasonality: {
    eyebrow: 'SUPPLY CALENDAR',
    title: 'Seasonal Availability Matrix',
    subtitle:
      'We never list out-of-season crops as available year-round. Our export schedule follows Egypt’s real harvest windows and pre-agreed contracts.',
    productCol: 'Product',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    legendIn: 'Active Export Window',
    legendOff: 'Off Season',
    note: 'Exact shipment availability depends on variety, weather conditions, and confirmed volume bookings.',
  },
  whyUs: {
    eyebrow: 'WHY AL-GAMEL',
    title: 'Built for Serious B2B Importers',
    subtitle: 'Three operational pillars that govern every shipment we coordinate.',
    items: [
      {
        title: 'Reliable Supply',
        desc: 'Securing agreed volumes and calibers directly through vetted Egyptian agricultural partners and packing houses.',
      },
      {
        title: 'Quality Focus',
        desc: 'Strict attention to sorting, grading, pre-cooling, and export-grade packaging matched to destination requirements.',
      },
      {
        title: 'Committed Delivery',
        desc: 'Clear communication, accurate export documentation, and disciplined coordination of sea and land shipping schedules.',
      },
    ],
  },
  process: {
    eyebrow: 'HOW WE WORK',
    title: 'Our Export Process',
    subtitle: 'Transparent coordination from inquiry to port arrival.',
    steps: [
      {
        num: '01',
        title: 'RFQ & Specification Alignment',
        desc: 'You submit required product, caliber, packing, volume, and destination port. We confirm seasonal availability and pricing.',
      },
      {
        num: '02',
        title: 'Sourcing & Packing Preparation',
        desc: 'Selected lots undergo sorting, sizing, quality checks, and packing into export cartons or mesh bags.',
      },
      {
        num: '03',
        title: 'Pre-Shipment Inspection & Docs',
        desc: 'Temperature verification, phytosanitary certificates, certificate of origin, and commercial export documentation.',
      },
      {
        num: '04',
        title: 'Reefer & Land Dispatch',
        desc: 'Coordinated loading into 40ft reefer containers or refrigerated trucks with timely shipment updates.',
      },
    ],
  },
  markets: {
    eyebrow: 'TARGET MARKETS',
    title: 'Serving Regional & International Importers',
    subtitle: 'Tailored logistics and documentation for key agricultural import corridors.',
    regions: [
      {
        name: 'GCC & Middle East',
        desc: 'Fast refrigerated land freight and sea connections to Saudi Arabia, UAE, Kuwait, Oman, Qatar, and Bahrain.',
      },
      {
        name: 'Russia & CIS Markets',
        desc: 'High-volume seasonal programs for Egyptian Valencia oranges, potatoes, onions, and grapes via Black Sea & Baltic routes.',
      },
      {
        name: 'Europe & UK',
        desc: 'Compliant grading, traceability coordination, and export-standard packaging for European wholesale buyers.',
      },
    ],
  },
  ctaBanner: {
    eyebrow: 'START AN INQUIRY',
    title: 'Ready to Source Egyptian Fresh Produce?',
    subtitle:
      'Send us your target product, required tonnage, and destination port. Our export team will respond with seasonal availability and a tailored quotation.',
    btnQuote: 'Request a Quote (RFQ)',
    btnWhatsapp: 'Chat on WhatsApp',
  },
  about: {
    eyebrow: 'ABOUT AL-GAMEL',
    title: 'Egyptian Produce. Global Standards. Reliable Supply.',
    subtitle:
      'A dedicated Egyptian agricultural exporter focused on reliable supply, transparent communication, and long-term international trade relationships.',
    storyTitle: 'Who We Are',
    storyP1:
      'AL-GAMEL is an Egyptian agricultural export company dedicated to connecting the quality of Egyptian agricultural produce with international markets.',
    storyP2:
      'We focus on sourcing and supplying fresh fruits and vegetables, working closely with vetted growers and packing partners to meet the exact specifications of international buyers, wholesalers, and distributors.',
    storyP3:
      'From product selection to export coordination, our goal is to build long-term business relationships based on trust, transparency, and reliability.',
    missionTitle: 'Our Mission',
    missionDesc:
      'To deliver consistent Egyptian fresh produce that meets international buyer specifications through disciplined sourcing, careful handling, and reliable export execution.',
    visionTitle: 'Our Vision',
    visionDesc:
      'To be a trusted long-term export partner for global food importers seeking dependable Egyptian agricultural supply.',
    principlesTitle: 'Our Core Principles',
    principles: [
      {
        title: 'Reliable Supply',
        desc: 'Securing product availability and quantities according to agreed requirements.',
      },
      {
        title: 'Quality Focus',
        desc: 'Paying close attention to product specifications, handling, and packaging requirements.',
      },
      {
        title: 'Commitment',
        desc: 'Maintaining clear communication and coordinating deliveries according to agreed schedules.',
      },
    ],
    transparencyTitle: 'Our Commitment to Accuracy',
    transparencyDesc:
      'We believe serious B2B partnerships start with honesty. We coordinate sourcing through vetted Egyptian agricultural partners and packing facilities rather than making exaggerated claims—ensuring every commitment we make is verifiable and deliverable.',
    engagementsEyebrow: 'INTERNATIONAL PRESENCE',
    engagementsTitle: 'Official Trade Forums & Diplomatic Engagements',
    engagementsEventBadge: 'Egypt – Kenya Business Forum',
    engagementsHeadline: 'Strengthening Egyptian–African Agricultural Trade',
    engagementsDesc:
      'AL-GAMEL actively participates in bilateral business forums and diplomatic trade initiatives to expand direct agricultural export channels across Africa, Europe, and global markets—connecting Egyptian growers with serious international importers.',
    engagementsCaption: 'AL-GAMEL alongside H.E. the Ambassador of Kenya during the Egypt – Kenya Business Forum.',
  },
  productsPage: {
    eyebrow: 'PRODUCT CATALOG',
    title: 'Egyptian Fresh Fruits & Vegetables',
    subtitle:
      'Browse our export portfolio. Filter by category or current seasonal availability and request a tailored quotation for your market.',
    filterAll: 'All Products',
    filterFruits: 'Fresh Fruits',
    filterVegetables: 'Fresh Vegetables',
    filterInSeason: 'Currently In Season',
    emptyState: 'No products match the selected filter.',
    varietiesLabel: 'Varieties',
    moqLabel: 'Min. Order',
    requestQuote: 'Request Quote',
  },
  productDetail: {
    backToCatalog: 'Back to All Products',
    originLabel: 'Origin',
    seasonLabel: 'Supply Season',
    varietiesLabel: 'Available Varieties',
    specsLabel: 'Product Specifications',
    packagingLabel: 'Packaging Options',
    moqLabel: 'Minimum Order Quantity',
    shippingLabel: 'Shipping Options',
    caliberLabel: 'Sizes / Calibers',
    tempLabel: 'Recommended Temp',
    containerLoadLabel: '40ft Reefer Load',
    whatsappBtn: 'Inquire via WhatsApp',
    whatsappPrefill: 'Hello AL-GAMEL, I would like to request a quote for Egyptian',
    rfqHeading: 'Request a Quote for This Product',
    rfqSubheading: 'Complete the form below and our export desk will reply with availability and pricing.',
  },
  qualityPage: {
    eyebrow: 'QUALITY & SOURCING',
    title: 'Disciplined Sourcing & Pre-Shipment Control',
    subtitle:
      'How we ensure every exported lot matches agreed buyer specifications from field selection to container loading.',
    pillars: [
      {
        title: 'Vetted Agricultural Partners',
        desc: 'We source exclusively from established Egyptian farms and packing stations with proven export handling experience.',
      },
      {
        title: 'Sorting, Sizing & Grading',
        desc: 'Every shipment is graded according to target market caliber requirements, color maturity, and skin quality.',
      },
      {
        title: 'Pre-Cooling & Cold Chain',
        desc: 'Rapid post-harvest cooling and temperature-controlled handling to preserve freshness and shelf life.',
      },
      {
        title: 'Pre-Shipment Verification',
        desc: 'Lot inspection before dispatch to confirm weight accuracy, carton labeling, and phytosanitary compliance.',
      },
    ],
    checklistTitle: 'Standard Pre-Export Inspection Checklist',
    checklist: [
      'Variety authenticity & harvest maturity check',
      'Size / caliber uniformity across cartons or bags',
      'Freedom from mechanical damage, pests, or decay',
      'Export-grade carton strength & palletization stability',
      'Pulp temperature & reefer container pre-cooling verification',
      'Accurate buyer labeling, batch codes & shipping marks',
    ],
    noteTitle: 'Transparent Quality Assurance',
    noteDesc:
      'Third-party inspection (such as SGS or Bureau Veritas) can be arranged at the buyer’s request prior to loading.',
  },
  logisticsPage: {
    eyebrow: 'EXPORT & LOGISTICS',
    title: 'Packaging, Documentation & Freight Coordination',
    subtitle:
      'End-to-end export logistics designed to keep fresh Egyptian produce moving smoothly to your destination port.',
    modesTitle: 'Freight & Shipping Options',
    modes: [
      {
        title: 'Sea Freight (40ft High-Cube Reefer)',
        desc: 'Ideal for high-volume international shipments to Russia, Europe, UK, Asia, and distant GCC ports.',
        details: [
          'Controlled atmosphere / temperature & humidity logging',
          'Palletized or loose-stowed loading per product spec',
          'Departures from Alexandria, Damietta, and Port Said',
        ],
      },
      {
        title: 'Refrigerated Land Freight',
        desc: 'Direct temperature-controlled trucking to Saudi Arabia, UAE, Kuwait, Jordan, and neighboring GCC markets.',
        details: [
          'Fast transit times for perishable fruits and vegetables',
          'Door-to-warehouse or border clearance coordination',
          'Flexible mixed-load or single-crop truckloads',
        ],
      },
    ],
    incotermsTitle: 'Supported Trade Terms (Incoterms)',
    incoterms: [
      { term: 'FOB', desc: 'Free On Board — Egyptian departure port (Alexandria / Damietta / Port Said).' },
      { term: 'CIF', desc: 'Cost, Insurance & Freight — delivered to your designated destination port.' },
      { term: 'CFR', desc: 'Cost & Freight — ocean freight arranged to your destination port.' },
    ],
    docsTitle: 'Standard Export Documentation',
    docs: [
      'Commercial Invoice & Detailed Packing List',
      'Bill of Lading (B/L) or Road Consignment Note (CMR)',
      'Phytosanitary Certificate (Egyptian Ministry of Agriculture)',
      'Certificate of Origin (Chamber of Commerce / EUR.1 where applicable)',
      'Temperature Recorder & Pre-Shipment Inspection Report (on request)',
    ],
  },
  contactPage: {
    eyebrow: 'CONTACT & RFQ',
    title: 'Connect with Our Export Desk',
    subtitle:
      'Submit an official Request for Quotation (RFQ) or reach our export team directly via WhatsApp or email.',
    directTitle: 'Direct Export Channels',
    emailLabel: 'Export Email',
    whatsappLabel: 'WhatsApp Business',
    locationLabel: 'Origin',
    locationValue: 'Egypt — Agricultural Export Operations',
    hoursLabel: 'Response Time',
    hoursValue: 'Within 24 Business Hours',
  },
  rfqForm: {
    title: 'Request a Quote (RFQ)',
    subtitle: 'Tell us what you need. Our export team will respond with seasonal availability and pricing.',
    fullName: 'Full Name',
    fullNamePh: 'Your full name',
    companyName: 'Company Name',
    companyNamePh: 'Importing company name',
    email: 'Business Email',
    emailPh: 'buyer@company.com',
    country: 'Destination Country',
    countryPh: 'e.g. Saudi Arabia, Russia, Germany',
    whatsapp: 'WhatsApp Number',
    whatsappPh: '+966 / +7 / +49 ...',
    product: 'Product',
    productPh: 'Select agricultural product',
    quantity: 'Required Quantity',
    quantityPh: 'e.g. 25 Tons / 1x 40ft Reefer',
    packaging: 'Packaging Requirements',
    packagingPh: 'e.g. 15 kg Telescopic Carton / Mesh Bags',
    destinationPort: 'Destination Port',
    destinationPortPh: 'e.g. Jeddah, Novorossiysk, Rotterdam',
    deliveryDate: 'Preferred Delivery / Shipment Window',
    additionalNotes: 'Additional Specifications',
    additionalNotesPh: 'Calibers, Incoterms (FOB/CIF), labeling, or special requirements...',
    submit: 'Submit Inquiry',
    submitting: 'Submitting Inquiry...',
    successTitle: 'Inquiry Received Successfully',
    successDesc:
      'Thank you for contacting AL-GAMEL. Your RFQ has been logged with our export team and we will follow up shortly.',
    refLabel: 'Inquiry Reference',
    submitAnother: 'Submit Another Inquiry',
    errorGeneric: 'Please check the required fields and try again.',
  },
  footer: {
    tagline:
      'Egyptian agricultural export company supplying fresh fruits and vegetables to international importers with reliable sourcing and committed delivery.',
    quickLinks: 'Navigation',
    productsTitle: 'Export Products',
    contactTitle: 'Export Desk',
    rights: 'All rights reserved.',
    positioning: 'Egyptian Produce. Global Standards. Reliable Supply.',
  },
};

const ar: Dictionary = {
  meta: {
    title: 'آل جميل | لتصدير المنتجات الزراعية المصرية — AL-GAMEL',
    description:
      'شركة آل جميل المصرية لتصدير المنتجات الزراعية الطازجة: البرتقال، المانجو، العنب، الرمان، البطاطس، البصل، الثوم، والبطاطا الحلوة للأسواق الدولية.',
  },
  nav: {
    home: 'الرئيسية',
    about: 'من نحن',
    products: 'منتجاتنا',
    quality: 'الجودة والتوريد',
    logistics: 'التصدير والشحن',
    contact: 'تواصل معنا',
    rfq: 'طلب عرض سعر',
    admin: 'الإدارة',
  },
  hero: {
    eyebrow: 'تصدير المنتجات الزراعية المصرية',
    headline: 'من أجود المحاصيل المصرية إلى الأسواق العالمية.',
    subheadline:
      'توريد موثوق، جودة مطابقة للمواصفات، والتزام بمواعيد الشحن للمستوردين وتجار الجملة وشركات التجارة الدولية.',
    ctaProducts: 'استكشف المنتجات',
    ctaQuote: 'اطلب عرض سعر',
    badge1: 'التزام بمواسم التصدير الفعلية',
    badge2: 'شحن بحري مبرد وبري',
    badge3: 'توريد كميات تجارية B2B',
  },
  intro: {
    eyebrow: 'نبذة عن الشركة',
    title: 'نربط جودة الزراعة المصرية بالتجارة الدولية.',
    p1: 'آل جميل شركة مصرية متخصصة في تصدير المنتجات الزراعية، تعمل على ربط جودة المحاصيل المصرية بالأسواق العالمية.',
    p2: 'نتعاون مع شركاء زراعيين ومحطات تعبئة موثوقة لتوفير الفواكه والخضروات الطازجة وفق مواصفات المستوردين واشتراطات التعبئة ومواعيد التسليم المتفق عليها.',
    cta: 'اقرأ قصتنا',
  },
  featured: {
    eyebrow: 'كتالوج التصدير',
    title: 'المنتجات الزراعية المصرية الرئيسية',
    subtitle:
      'توريد منظم مرتبط بمواسم الحصاد الفعلية في مصر. اختر المنتج للاطلاع على الأصناف وخيارات التعبئة وحمولة الحاوية.',
    viewAll: 'عرض جميع المنتجات',
    viewSpecs: 'المواصفات وطلب السعر',
    inSeason: 'متاح في الموسم',
    upcoming: 'الموسم قريباً',
    offSeason: 'خارج الموسم',
    origin: 'المنشأ',
    egypt: 'مصر',
    seasonLabel: 'موسم التصدير',
  },
  seasonality: {
    eyebrow: 'جدول التوافر الموسمي',
    title: 'مواسم التوريد الفعلية',
    subtitle:
      'لا نعرض المحاصيل الموسمية على أنها متاحة طوال العام. جدول التصدير لدينا يتبع مواسم الحصاد المصرية الفعلية والتعاقدات المسبقة.',
    productCol: 'المنتج',
    months: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
    legendIn: 'فترة التصدير المتاحة',
    legendOff: 'خارج الموسم',
    note: 'التوافر الدقيق للشحن يعتمد على الصنف والظروف المناخية وتأكيد الحجوزات.',
  },
  whyUs: {
    eyebrow: 'لماذا آل جميل',
    title: 'شريك تصدير مصمم لتلبية احتياجات المستورد المحترف',
    subtitle: 'ثلاثة مبادئ أساسية تحكم كل شحنة نقوم بتنسيقها.',
    items: [
      {
        title: 'توافر المنتجات',
        desc: 'العمل على توفير الكميات والأحجام المطلوبة وفقاً للمواصفات والاتفاقات من خلال شركاء زراعيين موثوقين.',
      },
      {
        title: 'الاهتمام بالجودة',
        desc: 'متابعة دقيقة لعمليات الفرز والتدريج والتبريد المسبق والتعبئة التصديرية المطابقة لمتطلبات السوق المستورد.',
      },
      {
        title: 'الالتزام بالمواعيد',
        desc: 'التواصل الواضح، تجهيز مستندات التصدير بدقة، والتنسيق المنضبط لمواعيد الشحن البحري والبري.',
      },
    ],
  },
  process: {
    eyebrow: 'آلية العمل',
    title: 'مراحل التصدير لدينا',
    subtitle: 'تنسيق شفاف من لحظة طلب عرض السعر وحتى وصول الشحنة.',
    steps: [
      {
        num: '01',
        title: 'طلب السعر وتحديد المواصفات',
        desc: 'تحدد المنتج، الأحجام، التعبئة، الكمية، وميناء الوصول، ونؤكد لك التوافر الموسمي وعرض السعر.',
      },
      {
        num: '02',
        title: 'التوريد والتجهيز والتعبئة',
        desc: 'تخضع الكميات المختارة للفرز والتدريج والفحص والتعبئة في كراتين تصدير أو عبوات شبكية حسب الطلب.',
      },
      {
        num: '03',
        title: 'الفحص قبل الشحن والمستندات',
        desc: 'فحص درجات الحرارة وإصدار الشهادة الزراعية وشهادة المنشأ وكافة مستندات التصدير الرسمية.',
      },
      {
        num: '04',
        title: 'الشحن المبرد والمتابعة',
        desc: 'تحميل منسق في حاويات مبردة 40 قدم أو شاحنات مبردة مع متابعة مستمرة لحالة الشحنة.',
      },
    ],
  },
  markets: {
    eyebrow: 'الأسواق المستهدفة',
    title: 'نخدم المستوردين في الأسواق الإقليمية والدولية',
    subtitle: 'حلول شحن ومستندات مخصصة لأهم أسواق الاستيراد الزراعي.',
    regions: [
      {
        name: 'دول الخليج والشرق الأوسط',
        desc: 'شحن بري مبرد سريع وشحن بحري إلى السعودية والإمارات والكويت وعمان وقطر والبحرين.',
      },
      {
        name: 'روسيا ودول الكومنولث',
        desc: 'برامج تصدير موسمية بكميات كبيرة للبرتقال الفالنسيا والبطاطس والبصل والعنب المصري.',
      },
      {
        name: 'أوروبا والمملكة المتحدة',
        desc: 'تدريج دقيق وتعبئة قياسية وتنسيق كامل للمواصفات المطلوبة لتجار الجملة في أوروبا.',
      },
    ],
  },
  ctaBanner: {
    eyebrow: 'ابدأ طلب التوريد',
    title: 'هل تبحث عن مورد موثوق للمنتجات الزراعية المصرية؟',
    subtitle:
      'أرسل لنا المنتج المطلوب والكمية وميناء الوصول، وسيقوم فريق التصدير بالرد عليك بالتوافر الموسمي وعرض السعر.',
    btnQuote: 'اطلب عرض سعر (RFQ)',
    btnWhatsapp: 'تواصل عبر واتساب',
  },
  about: {
    eyebrow: 'من نحن — آل جميل',
    title: 'من خيرات مصر إلى الأسواق العالمية.',
    subtitle: 'شركة مصرية متخصصة في تصدير المنتجات الزراعية، تركز على التوريد الموثوق وبناء علاقات تجارية طويلة الأمد.',
    storyTitle: 'تعريف الشركة',
    storyP1:
      'آل جميل شركة مصرية متخصصة في تصدير المنتجات الزراعية، تعمل على ربط جودة المنتجات الزراعية المصرية بالأسواق العالمية.',
    storyP2:
      'نركز على توفير وتوريد مجموعة متنوعة من الفواكه والخضروات الطازجة، من خلال التعاون مع الموردين والشركاء الزراعيين، بما يلبي احتياجات ومتطلبات المستوردين الدوليين.',
    storyP3:
      'من اختيار المحصول وحتى تنسيق الشحن، نسعى إلى بناء علاقات تجارية طويلة الأمد قائمة على الثقة والشفافية والالتزام.',
    missionTitle: 'رسالتنا',
    missionDesc:
      'توريد منتجات زراعية مصرية مطابقة لمواصفات المستورد الدولي عبر اختيار منضبط للمصادر، وتداول سليم، وتنفيذ تصديري دقيق.',
    visionTitle: 'رؤيتنا',
    visionDesc:
      'أن نكون الشريك التصديري الموثوق لمستوردي الغذاء الباحثين عن استمرارية ومصداقية في التوريد الزراعي المصري.',
    principlesTitle: 'مبادئ العمل الأساسية',
    principles: [
      {
        title: 'توافر المنتجات',
        desc: 'العمل على توفير الكميات المطلوبة وفقاً للمواصفات والاتفاقات.',
      },
      {
        title: 'الاهتمام بالجودة',
        desc: 'متابعة مواصفات المنتجات واشتراطات التداول والتعبئة.',
      },
      {
        title: 'الالتزام',
        desc: 'التواصل الواضح والتنسيق الدقيق لمواعيد التوريد والشحن المتفق عليها.',
      },
    ],
    transparencyTitle: 'التزامنا بالشفافية والمصداقية',
    transparencyDesc:
      'نؤمن أن الشراكة التجارية الجادة تبدأ بالوضوح. نحن ننسق التوريد عبر شركاء زراعيين ومحطات تعبئة معتمدة في مصر دون أي ادعاءات مبالغ فيها، لضمان أن كل التزام نقدمه قابل للتنفيذ والتحقق.',
    engagementsEyebrow: 'الحضور الدولي',
    engagementsTitle: 'المنتديات التجارية الرسمية والشراكات الدولية',
    engagementsEventBadge: 'منتدى الأعمال المصري الكيني',
    engagementsHeadline: 'تعزيز التبادل التجاري الزراعي بين مصر وإفريقيا',
    engagementsDesc:
      'تشارك آل جميل بفاعلية في منتديات الأعمال الثنائية واللقاءات الدبلوماسية التجارية لفتح قنوات تصدير مباشرة للمنتجات الزراعية المصرية نحو الأسواق الإفريقية والأوروبية والعالمية، وبناء علاقات ثقة مستدامة مع المستوردين الدوليين.',
    engagementsCaption: 'مشاركة آل جميل مع سعادة سفير جمهورية كينيا خلال فعاليات منتدى الأعمال المصري الكيني.',
  },
  productsPage: {
    eyebrow: 'كتالوج المنتجات',
    title: 'الفواكه والخضروات المصرية الطازجة',
    subtitle:
      'تصفح منتجاتنا التصديرية حسب الفئة أو التوافر الموسمي الحالي، واطلب عرض سعر مخصص لسوقك.',
    filterAll: 'جميع المنتجات',
    filterFruits: 'الفواكه الطازجة',
    filterVegetables: 'الخضروات الطازجة',
    filterInSeason: 'متاح حالياً في الموسم',
    emptyState: 'لا توجد منتجات مطابقة للتصفية المختارة.',
    varietiesLabel: 'الأصناف',
    moqLabel: 'الحد الأدنى',
    requestQuote: 'طلب عرض سعر',
  },
  productDetail: {
    backToCatalog: 'العودة إلى جميع المنتجات',
    originLabel: 'المنشأ',
    seasonLabel: 'موسم التوريد',
    varietiesLabel: 'الأصناف المتاحة',
    specsLabel: 'المواصفات الفنية',
    packagingLabel: 'خيارات التعبئة',
    moqLabel: 'الحد الأدنى للطلب',
    shippingLabel: 'طرق الشحن',
    caliberLabel: 'المقاسات / الأحجام',
    tempLabel: 'درجة حرارة الحفظ',
    containerLoadLabel: 'حمولة حاوية 40 قدم',
    whatsappBtn: 'استفسر عبر واتساب',
    whatsappPrefill: 'مرحباً شركة آل جميل، أود الاستفسار وطلب عرض سعر لمنتج',
    rfqHeading: 'اطلب عرض سعر لهذا المنتج',
    rfqSubheading: 'املأ البيانات التالية وسيقوم فريق التصدير بالرد عليك بالتوافر والأسعار.',
  },
  qualityPage: {
    eyebrow: 'الجودة والتوريد',
    title: 'اختيار المصادر والفحص قبل الشحن',
    subtitle: 'كيف نضمن مطابقة كل شحنة لمواصفات المستورد من مرحلة الفرز وحتى تحميل الحاوية.',
    pillars: [
      {
        title: 'شركاء زراعيون موثوقون',
        desc: 'نتعامل فقط مع مزارع ومحطات تعبئة مصرية ذات خبرة فعلية في التصدير والالتزام بالمواصفات.',
      },
      {
        title: 'الفرز والتدريج الدقيق',
        desc: 'يتم فرز وتدريج كل شحنة وفقاً للمقاسات والألوان ودرجة النضج المطلوبة في السوق المستورد.',
      },
      {
        title: 'التبريد المسبق وسلسلة التبريد',
        desc: 'تبريد سريع بعد الحصاد وتداول تحت درجات حرارة مضبوطة للحفاظ على الجودة وصلاحية الوصول.',
      },
      {
        title: 'التحقق قبل الشحن',
        desc: 'مراجعة الأوزان، سلامة الكراتين، الملصقات، ومطابقة الشحنة قبل الإغلاق والشحن.',
      },
    ],
    checklistTitle: 'قائمة الفحص القياسية قبل التصدير',
    checklist: [
      'التأكد من مطابقة الصنف ودرجة النضج المطلوبة',
      'تجانس الأحجام والمقاسات داخل العبوات',
      'الخلو من الإصابات الميكانيكية أو الآفات أو التلف',
      'متانة كراتين التصدير وثبات الرص على الباليتات',
      'قياس درجة حرارة اللب والتأكد من تبريد الحاوية',
      'دقة بيانات الملصقات وعلامات الشحن الخاصة بالمستورد',
    ],
    noteTitle: 'شهادات الفحص المستقلة',
    noteDesc: 'يمكن ترتيب فحص طرف ثالث (مثل SGS أو Bureau Veritas) قبل التحميل بناءً على طلب المستورد.',
  },
  logisticsPage: {
    eyebrow: 'التصدير واللوجستيات',
    title: 'التعبئة، المستندات، وتنسيق الشحن',
    subtitle: 'منظومة لوجستية متكاملة لضمان وصول المحاصيل المصرية الطازجة إلى مينائك بأفضل حالة.',
    modesTitle: 'خيارات النقل والشحن',
    modes: [
      {
        title: 'الشحن البحري (حاويات مبردة 40 قدم)',
        desc: 'مناسب للشحنات التجارية الكبيرة إلى روسيا وأوروبا والمملكة المتحدة وموانئ الخليج البعيدة.',
        details: [
          'ضبط وتسجيل درجات الحرارة والرطوبة والتهوية',
          'تحميل على باليتات أو رص مباشر حسب طبيعة المنتج',
          'الشحن من موانئ الإسكندرية ودمياط وبورسعيد',
        ],
      },
      {
        title: 'الشحن البري المبرد',
        desc: 'شاحنات مبردة مباشرة إلى السعودية والإمارات والكويت والأردن ودول الخليج.',
        details: [
          'سرعة في زمن الوصول للمحاصيل الطازجة سريعة التلف',
          'تنسيق مستندات العبور والتخليص الحدودي',
          'مرونة في تحميل شحنات كاملة أو مختلطة',
        ],
      },
    ],
    incotermsTitle: 'شروط التجارة الدولية المتاحة (Incoterms)',
    incoterms: [
      { term: 'FOB', desc: 'التسليم على ظهر السفينة في ميناء التصدير المصري.' },
      { term: 'CIF', desc: 'التكلفة والتأمين والشحن حتى ميناء الوصول المحدد.' },
      { term: 'CFR', desc: 'التكلفة والشحن البحري حتى ميناء الوصول.' },
    ],
    docsTitle: 'مستندات التصدير القياسية',
    docs: [
      'الفاتورة التجارية وقائمة التعبئة التفصيلية',
      'بوليصة الشحن البحري (B/L) أو البري (CMR)',
      'الشهادة الصحية النباتية (الحجر الزراعي المصري)',
      'شهادة المنشأ (الغرفة التجارية / EUR.1 حسب الاتفاقية)',
      'تقرير مسجل الحرارة أو الفحص قبل الشحن (عند الطلب)',
    ],
  },
  contactPage: {
    eyebrow: 'التواصل وطلبات الأسعار',
    title: 'تواصل مع فريق التصدير',
    subtitle: 'أرسل طلب عرض سعر رسمي (RFQ) أو تواصل معنا مباشرة عبر واتساب أو البريد الإلكتروني.',
    directTitle: 'قنوات التواصل المباشر',
    emailLabel: 'بريد التصدير',
    whatsappLabel: 'واتساب الأعمال',
    locationLabel: 'المنشأ',
    locationValue: 'جمهورية مصر العربية — عمليات التصدير الزراعي',
    hoursLabel: 'سرعة الاستجابة',
    hoursValue: 'خلال 24 ساعة عمل',
  },
  rfqForm: {
    title: 'طلب عرض سعر (RFQ)',
    subtitle: 'أخبرنا باحتياجاتك، وسيتواصل معك فريق التصدير بالتوافر الموسمي والأسعار.',
    fullName: 'الاسم الكامل',
    fullNamePh: 'الاسم الكامل',
    companyName: 'اسم الشركة',
    companyNamePh: 'اسم الشركة المستوردة',
    email: 'البريد الإلكتروني للعمل',
    emailPh: 'buyer@company.com',
    country: 'دولة الوجهة',
    countryPh: 'مثال: السعودية، روسيا، ألمانيا',
    whatsapp: 'رقم الواتساب',
    whatsappPh: '+966 / +7 / +20 ...',
    product: 'المنتج المطلوب',
    productPh: 'اختر المنتج الزراعي',
    quantity: 'الكمية المطلوبة',
    quantityPh: 'مثال: 25 طن / حاوية 40 قدم',
    packaging: 'خيارات التعبئة المطلوبة',
    packagingPh: 'مثال: كرتون 15 كجم / شيكارة شبك',
    destinationPort: 'ميناء الوصول',
    destinationPortPh: 'مثال: جدة، نوفوروسيسك، روتردام',
    deliveryDate: 'موعد التسليم / الشحن المفضل',
    additionalNotes: 'مواصفات إضافية',
    additionalNotesPh: 'المقاسات، شروط الشحن (FOB/CIF)، الملصقات أو أي متطلبات أخرى...',
    submit: 'إرسال طلب عرض السعر',
    submitting: 'جاري إرسال الطلب...',
    successTitle: 'تم استلام طلبك بنجاح',
    successDesc: 'شكراً لتواصلك مع شركة آل جميل. تم تسجيل طلب عرض السعر وسيتواصل معك فريق التصدير قريباً.',
    refLabel: 'الرقم المرجعي للطلب',
    submitAnother: 'إرسال طلب جديد',
    errorGeneric: 'يرجى التأكد من ملء الحقول المطلوبة والمحاولة مرة أخرى.',
  },
  footer: {
    tagline:
      'شركة مصرية متخصصة في تصدير الفواكه والخضروات الطازجة للأسواق الدولية بتوريد موثوق والتزام بمواعيد الشحن.',
    quickLinks: 'روابط سريعة',
    productsTitle: 'منتجات التصدير',
    contactTitle: 'مكتب التصدير',
    rights: 'جميع الحقوق محفوظة.',
    positioning: 'من خيرات مصر إلى الأسواق العالمية.',
  },
};

const ru: Dictionary = {
  meta: {
    title: 'AL-GAMEL | Экспорт сельхозпродукции из Египта — Свежие фрукты и овощи',
    description:
      'AL-GAMEL — египетская компания-экспортер свежих апельсинов, манго, винограда, гранатов, картофеля, лука, чеснока и батата на международные рынки.',
  },
  nav: {
    home: 'Главная',
    about: 'О компании',
    products: 'Продукция',
    quality: 'Качество и отбор',
    logistics: 'Экспорт и логистика',
    contact: 'Контакты',
    rfq: 'Запросить цену',
    admin: 'Админ',
  },
  hero: {
    eyebrow: 'ЭКСПОРТ СЕЛЬХОЗПРОДУКЦИИ ИЗ ЕГИПТА',
    headline: 'От лучших урожаев Египта — на мировые рынки.',
    subheadline:
      'Надежные поставки, стабильное качество и точные сроки отгрузки для международных импортеров, оптовых компаний и дистрибьюторов.',
    ctaProducts: 'Каталог продукции',
    ctaQuote: 'Запросить цену (RFQ)',
    badge1: 'Реальные сезоны поставок',
    badge2: 'Рефрижераторные контейнеры',
    badge3: 'Оптовые B2B-отгрузки',
  },
  intro: {
    eyebrow: 'О НАШЕЙ КОМПАНИИ',
    title: 'Связываем сельское хозяйство Египта с международной торговлей.',
    p1: 'AL-GAMEL — египетская экспортная компания, специализирующаяся на поставках свежей сельскохозяйственной продукции на мировые рынки.',
    p2: 'Мы работаем напрямую с проверенными аграрными партнерами и упаковочными станциями, обеспечивая полное соответствие калибру, упаковке и графику отгрузок импортера.',
    cta: 'Подробнее о нас',
  },
  featured: {
    eyebrow: 'ЭКСПОРТНЫЙ КАТАЛОГ',
    title: 'Основная продукция из Египта',
    subtitle:
      'Системные B2B-поставки в строгом соответствии с реальным календарем урожая. Выберите культуру для просмотра сортов, упаковки и загрузки контейнера.',
    viewAll: 'Весь каталог',
    viewSpecs: 'Спецификации и запрос',
    inSeason: 'В сезоне',
    upcoming: 'Скоро сезон',
    offSeason: 'Не в сезоне',
    origin: 'Происхождение',
    egypt: 'Египет',
    seasonLabel: 'Сезон экспорта',
  },
  seasonality: {
    eyebrow: 'КАЛЕНДАРЬ ПОСТАВОК',
    title: 'Сезонная доступность продукции',
    subtitle:
      'Мы не указываем сезонные культуры как доступные круглый год. Наш график отгрузок отражает реальные окна сбора урожая в Египте.',
    productCol: 'Продукт',
    months: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
    legendIn: 'Активный сезон экспорта',
    legendOff: 'Вне сезона',
    note: 'Фактическая доступность отгрузки зависит от сорта, погодных условий и подтвержденных объемов.',
  },
  whyUs: {
    eyebrow: 'ПОЧЕМУ AL-GAMEL',
    title: 'Надежный партнер для профессиональных импортеров',
    subtitle: 'Три ключевых принципа, на которых строится каждая наша отгрузка.',
    items: [
      {
        title: 'Надежность поставок',
        desc: 'Обеспечение согласованных объемов и калибров через проверенные египетские хозяйства и сортировочные линии.',
      },
      {
        title: 'Контроль качества',
        desc: 'Строгий контроль сортировки, калибровки, предварительного охлаждения и экспортной упаковки под стандарты рынка.',
      },
      {
        title: 'Точность отгрузок',
        desc: 'Прозрачная коммуникация, точное оформление экспортных документов и соблюдение графиков морской и наземной доставки.',
      },
    ],
  },
  process: {
    eyebrow: 'КАК МЫ РАБОТАЕМ',
    title: 'Этапы экспортной поставки',
    subtitle: 'Четкая координация от получения запроса до прибытия в порт назначения.',
    steps: [
      {
        num: '01',
        title: 'Запрос (RFQ) и согласование',
        desc: 'Вы указываете культуру, калибр, упаковку, объем и порт назначения. Мы подтверждаем наличие и цену.',
      },
      {
        num: '02',
        title: 'Отбор и упаковка партии',
        desc: 'Продукция проходит сортировку, калибровку, проверку качества и фасовку в экспортные коробки или сетки.',
      },
      {
        num: '03',
        title: 'Предотгрузочный контроль и документы',
        desc: 'Проверка температуры, оформление фитосанитарного сертификата, сертификата происхождения и инвойсов.',
      },
      {
        num: '04',
        title: 'Рефрижераторная отгрузка',
        desc: 'Загрузка в 40-футовые рефконтейнеры (Reefer) или авторефрижераторы с оперативным информированием клиента.',
      },
    ],
  },
  markets: {
    eyebrow: 'ГЕОГРАФИЯ ЭКСПОРТА',
    title: 'Работаем с импортерами по всему миру',
    subtitle: 'Отлаженная логистика и документация для ключевых направлений импорта.',
    regions: [
      {
        name: 'Россия и страны СНГ',
        desc: 'Крупнотоннажные сезонные программы по апельсинам Валенсия, картофелю, луку и винограду через Новороссийск и Санкт-Петербург.',
      },
      {
        name: 'Страны Персидского залива и Ближний Восток',
        desc: 'Быстрая рефрижераторная автодоставка и морские линии в Саудовскую Аравию, ОАЭ, Кувейт, Оман, Катар и Бахрейн.',
      },
      {
        name: 'Европа и Великобритания',
        desc: 'Калибровка, стандартизированная упаковка и документальное сопровождение для европейских оптовых сетей.',
      },
    ],
  },
  ctaBanner: {
    eyebrow: 'НАЧАТЬ СОТРУДНИЧЕСТВО',
    title: 'Готовы к закупкам свежей продукции из Египта?',
    subtitle:
      'Отправьте нам интересующий товар, объем в тоннах и порт назначения. Наш экспортный отдел подготовит коммерческое предложение.',
    btnQuote: 'Отправить запрос (RFQ)',
    btnWhatsapp: 'Написать в WhatsApp',
  },
  about: {
    eyebrow: 'О КОМПАНИИ AL-GAMEL',
    title: 'Египетская продукция. Мировые стандарты. Надежные поставки.',
    subtitle:
      'Специализированный экспортер сельскохозяйственной продукции из Египта, ориентированный на долгосрочное B2B-партнерство.',
    storyTitle: 'О нас',
    storyP1:
      'AL-GAMEL — египетская компания по экспорту сельхозпродукции, созданная для прямого выхода качественных египетских урожаев на международные рынки.',
    storyP2:
      'Мы специализируемся на отборе и поставках свежих фруктов и овощей, тесно сотрудничая с проверенными поставщиками и упаковочными центрами для выполнения требований зарубежных покупателей.',
    storyP3:
      'От отбора партии до координации отгрузки наша цель — выстраивать долгосрочные деловые отношения на основе доверия, прозрачности и обязательности.',
    missionTitle: 'Наша миссия',
    missionDesc:
      'Поставлять стабильную по качеству свежую продукцию из Египта, соответствующую спецификациям импортеров, за счет четкого отбора и надежной логистики.',
    visionTitle: 'Наше видение',
    visionDesc:
      'Стать надежным долгосрочным партнером для мировых импортеров продовольствия, заинтересованных в стабильных поставках из Египта.',
    principlesTitle: 'Ключевые принципы',
    principles: [
      {
        title: 'Надежность поставок',
        desc: 'Обеспечение наличия продукции и согласованных объемов точно по контракту.',
      },
      {
        title: 'Фокус на качестве',
        desc: 'Внимание к спецификациям товара, условиям хранения и экспортной упаковке.',
      },
      {
        title: 'Обязательность',
        desc: 'Прозрачная коммуникация и строгое соблюдение согласованных сроков отгрузки.',
      },
    ],
    transparencyTitle: 'Принцип честности и проверяемости',
    transparencyDesc:
      'Серьезный B2B-бизнес строится на фактах. Мы координируем закупки и упаковку через проверенных египетских партнеров без преувеличений — чтобы каждое наше обещание было реально выполнимым.',
    engagementsEyebrow: 'МЕЖДУНАРОДНОЕ ПРИСУТСТВИЕ',
    engagementsTitle: 'Официальные бизнес-форумы и торговые партнерства',
    engagementsEventBadge: 'Бизнес-форум Египет – Кения',
    engagementsHeadline: 'Развитие сельскохозяйственной торговли между Египтом и Африкой',
    engagementsDesc:
      'Компания AL-GAMEL активно участвует в двусторонних деловых форумах и дипломатических торговых инициативах, развивая прямые экспортные каналы египетской сельхозпродукции на рынки Африки, Европы и мира.',
    engagementsCaption: 'Представитель AL-GAMEL с Его Превосходительством Послом Кении на Бизнес-форуме Египет – Кения.',
  },
  productsPage: {
    eyebrow: 'КАТАЛОГ ПРОДУКЦИИ',
    title: 'Свежие фрукты и овощи из Египта',
    subtitle:
      'Изучите наш экспортный ассортимент. Фильтруйте по категории или текущему сезону и запрашивайте коммерческое предложение.',
    filterAll: 'Вся продукция',
    filterFruits: 'Свежие фрукты',
    filterVegetables: 'Свежие овощи',
    filterInSeason: 'Сейчас в сезоне',
    emptyState: 'Нет товаров, соответствующих выбранному фильтру.',
    varietiesLabel: 'Сорта',
    moqLabel: 'Мин. заказ',
    requestQuote: 'Запросить цену',
  },
  productDetail: {
    backToCatalog: 'Назад в каталог',
    originLabel: 'Происхождение',
    seasonLabel: 'Сезон поставок',
    varietiesLabel: 'Доступные сорта',
    specsLabel: 'Спецификации',
    packagingLabel: 'Варианты упаковки',
    moqLabel: 'Минимальный заказ (MOQ)',
    shippingLabel: 'Варианты доставки',
    caliberLabel: 'Калибры / Размеры',
    tempLabel: 'Температура хранения',
    containerLoadLabel: 'Загрузка 40ft Reefer',
    whatsappBtn: 'Запрос в WhatsApp',
    whatsappPrefill: 'Здравствуйте AL-GAMEL, интересует коммерческое предложение на египетский продукт:',
    rfqHeading: 'Запросить коммерческое предложение',
    rfqSubheading: 'Заполните форму ниже, и наш экспортный отдел свяжется с вами по цене и наличию.',
  },
  qualityPage: {
    eyebrow: 'КАЧЕСТВО И ОТБОР',
    title: 'Контроль отбора и предотгрузочная проверка',
    subtitle:
      'Как мы обеспечиваем соответствие каждой экспортной партии требованиям покупателя до закрытия контейнера.',
    pillars: [
      {
        title: 'Проверенные партнеры',
        desc: 'Закупка осуществляется только у надежных египетских хозяйств и упаковочных линий с опытом экспорта.',
      },
      {
        title: 'Сортировка и калибровка',
        desc: 'Каждая партия калибруется по размерам, окраске, спелости и качеству кожуры под требования рынка.',
      },
      {
        title: 'Холодовая цепь',
        desc: 'Быстрое предварительное охлаждение после сбора и поддержание температурного режима при погрузке.',
      },
      {
        title: 'Проверка перед отгрузкой',
        desc: 'Контроль веса нетто, прочности коробок, маркировки и соответствия фитосанитарным нормам.',
      },
    ],
    checklistTitle: 'Стандартный чек-лист перед отгрузкой',
    checklist: [
      'Проверка подлинности сорта и степени зрелости',
      'Однородность калибра и размера в упаковке',
      'Отсутствие механических повреждений, вредителей и гнили',
      'Прочность экспортной тары и надежность паллетирования',
      'Замер температуры мякоти и проверка охлаждения контейнера',
      'Точность маркировки и экспортных знаков покупателя',
    ],
    noteTitle: 'Независимая инспекция',
    noteDesc: 'По запросу покупателя перед погрузкой может быть организована инспекция SGS или Bureau Veritas.',
  },
  logisticsPage: {
    eyebrow: 'ЭКСПОРТ И ЛОГИСТИКА',
    title: 'Упаковка, документация и фрахт',
    subtitle:
      'Комплексная координация экспорта для бесперебойной доставки свежей продукции из Египта в ваш порт.',
    modesTitle: 'Способы доставки',
    modes: [
      {
        title: 'Морской фрахт (40ft High-Cube Reefer)',
        desc: 'Оптимально для регулярных отгрузок в Россию, Европу, Великобританию и удаленные порты.',
        details: [
          'Контроль температуры, влажности и вентиляции (дата-логгеры)',
          'Паллетированная или навальная загрузка по спецификации',
          'Отправка из портов Александрия, Дамиетта и Порт-Саид',
        ],
      },
      {
        title: 'Автомобильные рефрижераторы',
        desc: 'Прямые поставки в Саудовскую Аравию, ОАЭ, Кувейт, Иорданию и страны Персидского залива.',
        details: [
          'Короткие сроки транзита для скоропортящейся продукции',
          'Координация таможенного оформления на границах',
          'Гибкая комплектация моно- или сборных партий',
        ],
      },
    ],
    incotermsTitle: 'Условия поставки (Incoterms)',
    incoterms: [
      { term: 'FOB', desc: 'Отгрузка на судно в египетском порту (Александрия / Дамиетта / Порт-Саид).' },
      { term: 'CIF', desc: 'Стоимость, страхование и фрахт до вашего порта назначения.' },
      { term: 'CFR', desc: 'Стоимость и морской фрахт до порта назначения.' },
    ],
    docsTitle: 'Пакет экспортных документов',
    docs: [
      'Коммерческий инвойс и подробный упаковочный лист',
      'Коносамент (Bill of Lading) или автонакладная (CMR)',
      'Фитосанитарный сертификат (Минсельхоз Египта)',
      'Сертификат происхождения (Торгово-промышленная палата / EUR.1)',
      'Отчет терморегистратора и предотгрузочной инспекции (по запросу)',
    ],
  },
  contactPage: {
    eyebrow: 'КОНТАКТЫ И ЗАПРОС ЦЕНЫ',
    title: 'Связаться с экспортным отделом',
    subtitle:
      'Отправьте официальный запрос коммерческого предложения (RFQ) или свяжитесь с нами напрямую через WhatsApp или e-mail.',
    directTitle: 'Прямые каналы связи',
    emailLabel: 'Экспортный e-mail',
    whatsappLabel: 'WhatsApp Business',
    locationLabel: 'Происхождение',
    locationValue: 'Египет — Экспортные операции',
    hoursLabel: 'Время ответа',
    hoursValue: 'В течение 24 рабочих часов',
  },
  rfqForm: {
    title: 'Запросить коммерческое предложение (RFQ)',
    subtitle: 'Укажите параметры закупки. Наш экспортный отдел ответит по наличию и ценам.',
    fullName: 'ФИО',
    fullNamePh: 'Ваше полное имя',
    companyName: 'Название компании',
    companyNamePh: 'Компания-импортер',
    email: 'Рабочий e-mail',
    emailPh: 'buyer@company.com',
    country: 'Страна назначения',
    countryPh: 'Например: Россия, Саудовская Аравия',
    whatsapp: 'Номер WhatsApp',
    whatsappPh: '+7 / +966 / +49 ...',
    product: 'Продукт',
    productPh: 'Выберите сельхозпродукцию',
    quantity: 'Требуемый объем',
    quantityPh: 'Например: 25 тонн / 1x 40ft Reefer',
    packaging: 'Требования к упаковке',
    packagingPh: 'Например: гофрокороб 15 кг / сетка',
    destinationPort: 'Порт назначения',
    destinationPortPh: 'Например: Новороссийск, Джидда, Санкт-Петербург',
    deliveryDate: 'Желаемый срок отгрузки',
    additionalNotes: 'Дополнительные требования',
    additionalNotesPh: 'Калибры, условия (FOB/CIF), маркировка и особые пожелания...',
    submit: 'Отправить запрос',
    submitting: 'Отправка запроса...',
    successTitle: 'Запрос успешно отправлен',
    successDesc:
      'Благодарим за обращение в AL-GAMEL. Ваш запрос зарегистрирован в системе, наш менеджер свяжется с вами в ближайшее время.',
    refLabel: 'Номер заявки',
    submitAnother: 'Отправить еще один запрос',
    errorGeneric: 'Пожалуйста, проверьте обязательные поля и попробуйте снова.',
  },
  footer: {
    tagline:
      'Египетский экспортер свежих фруктов и овощей на международные рынки: надежные поставки, контроль качества и соблюдение сроков.',
    quickLinks: 'Навигация',
    productsTitle: 'Продукция',
    contactTitle: 'Экспортный отдел',
    rights: 'Все права защищены.',
    positioning: 'Египетская продукция. Мировые стандарты.',
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, ar, ru };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}
