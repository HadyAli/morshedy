// ============================================================
//  كل الإعدادات في الملف ده — غيّر من هنا بس
// ============================================================

export const SITE = {
  brandAr: "معمار المرشدي",
  brandEn: "MORSHEDY GROUP",
  domain: "https://www.morshedysales.com/", // ← حط الدومين هنا
  phone: "01110007892",
  phoneIntl: "+201110007892",
  whatsapp: "201110007892",
  web3formsKey: "", // ← حط مفتاح Web3Forms هنا (لو فاضي الفورم يحوّل على واتساب)
  // Google Ads — حط الـ IDs هنا
  gtagId: "", // مثال: AW-123456789
  conversions: {
    form: "", // مثال: AW-123456789/AbCdEf
    whatsapp: "",
    call: "",
  },
  agencyUrl: "#", // ← حط رابط موقع One Click هنا
};

export type Unit = {
  name: string;
  latin: string;
  image: string;
  chips: string[];
  price: string; // "يبدأ من 4 مليون" أو "اطلب السعر"
};

export type Project = {
  id: string;
  nameAr: string;
  nameEn: string;
  area: string; // المنطقة
  hero: string;
  tagline: string;
  about: string[];
  stats: { value: string; label: string }[];
  startPrice: string;
  priceNote?: string;
  quoteOnly?: boolean;
  administrative?: boolean;
  plans: { title: string; down: string; years: string; note: string }[];
  units: Unit[];
  lifestyle: { title: string; image: string }[];
  amenities: string[];
  location: {
    text: string;
    distances: { place: string; time: string }[];
    nearby: string[];
    mapQuery: string;
  };
  masterplan?: string;
  floorplan?: string;
  galleryLabels?: string[];
  gallery: string[];
  featureImage: string;
};

export type LandingPage = {
  slug: string;
  title: string; // SEO title
  description: string;
  keywords: string[];
  h1a: string;
  h1b: string;
  pill: string;
  heroImage: string;
  projects: Project[];
  faq: { q: string; a: string }[];
};

const img = (p: string) => `/images/${p}.webp`;

// ============================================================
//  المشاريع
// ============================================================

const kattameyaGate: Project = {
  id: "kattameya-gate",
  nameAr: "قطامية جيت",
  nameEn: "KATTAMEYA GATE",
  area: "طريق القطامية – العين السخنة",
  hero: img("kg/hero"),
  tagline: "مجتمع سكني وتجاري متكامل بتصميم VDP الإسباني",
  about: [
    "قطامية جيت من أحدث مشروعات معمار المرشدي على طريق القطامية – العين السخنة، على بعد دقائق من القاهرة الجديدة والمعادي ومطار القاهرة الدولي.",
    "المشروع مقام على مساحة 43,700 م² ويضم 2,479 وحدة سكنية من الاستوديو حتى 3 غرف، بمساحات من 47 م² حتى 156 م². التصميم من توقيع مكتب VDP العالمي: دور أرضي تجاري، و11 دور سكني، ودورين جراج تحت الأرض.",
  ],
  stats: [
    { value: "43,700", label: "م² مساحة المشروع" },
    { value: "2,479", label: "وحدة سكنية" },
    { value: "47–156", label: "م² مساحات الوحدات" },
  ],
  startPrice: "4 مليون",
  plans: [{ title: "نظام التقسيط", down: "5%", years: "8", note: "مقدم 5% فقط وتقسيط على 8 سنوات" }],
  units: [
    { name: "استوديو", latin: "STUDIO", image: img("kg/lounge"), chips: ["من 47 م²", "تقسيط 8 سنين"], price: "يبدأ من 4 مليون" },
    { name: "شقة غرفتين", latin: "2 BEDROOMS", image: img("kg/reception"), chips: ["مساحات متنوعة", "مقدم 5%"], price: "اطلب السعر" },
    { name: "شقة 3 غرف", latin: "3 BEDROOMS", image: img("kg/facade"), chips: ["حتى 156 م²", "مقدم 5%"], price: "اطلب السعر" },
  ],
  lifestyle: [
    { title: "حمامات سباحة", image: img("kg/pool") },
    { title: "سبا ولاونج", image: img("kg/lounge") },
    { title: "مداخل فندقية", image: img("kg/lobby") },
    { title: "دور أرضي تجاري", image: img("kg/night") },
  ],
  amenities: ["حمامات سباحة", "سبا", "جيم", "مول تجاري", "مطاعم وكافيهات", "ممشى مفتوح", "جراج تحت الأرض", "أمن 24 ساعة", "Vodafone Home"],
  location: {
    text: "على طريق القطامية – العين السخنة، في منطقة حيوية ومتصلة بالمحاور الرئيسية.",
    distances: [
      { place: "القاهرة الجديدة", time: "دقائق" },
      { place: "المعادي", time: "دقائق" },
      { place: "مطار القاهرة", time: "دقائق" },
    ],
    nearby: ["الطريق الدائري", "التجمع الخامس", "القطامية", "طريق العين السخنة"],
    mapQuery: "Kattameya Gate Morshedy",
  },
  masterplan: img("kg/masterplan"),
  gallery: [img("kg/night"), img("kg/facade"), img("kg/pool-court"), img("kg/pool"), img("kg/lounge"), img("kg/reception"), img("kg/lobby"), img("kg/admin")],
  featureImage: img("kg/pool-court"),
};

const rayhanah: Project = {
  id: "rayhanah-avenue",
  nameAr: "ريحانة أفينيو",
  nameEn: "RAYHANAH AVENUE",
  area: "زهراء المعادي",
  hero: img("ra/hero"),
  tagline: "استلام فوري في قلب زهراء المعادي أمام نادي وادي دجلة",
  about: [
    "ريحانة أفينيو مشروع سكني متكامل في قلب زهراء المعادي، أمام نادي وادي دجلة الرياضي مباشرة، على مساحة 13,377 م².",
    "يضم 810 وحدة سكنية بمساحات من 73 م² حتى 234 م² موزعة على 7 أبراج، مع دور أرضي تجاري ومساحات خضراء وروف جاردن. والوحدات جاهزة للاستلام الفوري.",
  ],
  stats: [
    { value: "13,377", label: "م² مساحة المشروع" },
    { value: "810", label: "وحدة سكنية" },
    { value: "7", label: "أبراج سكنية" },
  ],
  startPrice: "5 مليون",
  plans: [{ title: "استلام فوري", down: "10%", years: "10", note: "استلم فورًا بمقدم 10% وقسّط الباقي على 10 سنوات" }],
  units: [
    { name: "استوديو", latin: "STUDIO", image: img("ra/living"), chips: ["استلام فوري", "تقسيط 10 سنين"], price: "يبدأ من 5 مليون" },
    { name: "شقة غرفتين", latin: "2 BEDROOMS", image: img("ra/bedroom"), chips: ["استلام فوري", "مقدم 10%"], price: "اطلب السعر" },
    { name: "شقة 3 غرف", latin: "3 BEDROOMS", image: img("ra/facade-2"), chips: ["حتى 234 م²", "مقدم 10%"], price: "اطلب السعر" },
  ],
  lifestyle: [
    { title: "حمام سباحة", image: img("ra/real-pool-2") },
    { title: "مداخل رخام", image: img("ra/real-lobby-2") },
    { title: "منطقة تجارية", image: img("ra/retail") },
    { title: "تشطيبات راقية", image: img("ra/living") },
  ],
  amenities: ["حمام سباحة", "جيم", "محلات تجارية", "مطاعم وكافيهات", "روف جاردن", "مناطق للعائلة", "أمن 24 ساعة", "Vodafone Home"],
  location: {
    text: "في قلب زهراء المعادي أمام نادي وادي دجلة مباشرة، وقريب من أكبر مجمعات المدارس.",
    distances: [
      { place: "نادي وادي دجلة", time: "أمامه" },
      { place: "كارفور المعادي", time: "دقائق" },
      { place: "الطريق الدائري", time: "دقائق" },
    ],
    nearby: ["زهراء المعادي", "كارفور المعادي", "مجمعات المدارس", "دجلة المعادي"],
    mapQuery: "Rayhanah Avenue Zahraa El Maadi",
  },
  masterplan: img("ra/masterplan"),
  gallery: [img("ra/real-tower-1"), img("ra/real-pool-2"), img("ra/real-pool-1"), img("ra/real-lobby-1"), img("ra/real-tower-2"), img("ra/real-lobby-2"), img("ra/facade-1"), img("ra/facade-3")],
  featureImage: img("ra/real-pool-2"),
};

const westCourts: Project = {
  id: "west-courts",
  nameAr: "ويست كورتس",
  nameEn: "WEST COURTS",
  area: "أكتوبر الجديدة – طريق الواحات",
  hero: img("wc/hero"),
  tagline: "The Art of Boutique Living — مباني منخفضة من 3 أدوار وسط الخضرة",
  about: [
    "ويست كورتس مجتمع متكامل على مساحة 150 فدان على طريق الواحات في أكتوبر الجديدة: سكني وتجاري وإداري، بمباني منخفضة من 3 أدوار فقط تحقق الخصوصية والهدوء.",
    "كل كلاستر سكني فيه كورت خاص وتراسات بجاردن ومناطق للشواء والأطفال، والمنطقة التجارية والإدارية منفصلة تمامًا عن السكن، والمشروع له 3 بوابات.",
  ],
  stats: [
    { value: "150", label: "فدان مساحة المشروع" },
    { value: "3", label: "أدوار فقط لكل مبنى" },
    { value: "2", label: "مدرسة + حضانة" },
  ],
  startPrice: "3 مليون",
  plans: [{ title: "نظام التقسيط", down: "5%", years: "10", note: "مقدم 5% وتقسيط على 10 سنوات" }],
  units: [
    { name: "شقة غرفة", latin: "1 BEDROOM", image: img("wc/terrace"), chips: ["مقدم 5%", "تقسيط 10 سنين"], price: "يبدأ من 3 مليون" },
    { name: "شقة غرفتين", latin: "2 BEDROOMS", image: img("wc/building"), chips: ["مقدم 5%", "تقسيط 10 سنين"], price: "اطلب السعر" },
    { name: "شقة 3 غرف", latin: "3 BEDROOMS", image: img("wc/courtyard"), chips: ["مقدم 5%", "تقسيط 10 سنين"], price: "اطلب السعر" },
  ],
  lifestyle: [
    { title: "حمامات سباحة", image: img("wc/pool") },
    { title: "كلوب هاوس", image: img("wc/clubhouse") },
    { title: "منطقة تجارية منفصلة", image: img("wc/retail") },
    { title: "كورتات خضراء", image: img("wc/courtyard") },
  ],
  amenities: ["نادي رياضي", "تنس وبادل", "كرة قدم وباسكت", "حمامات سباحة", "كلوب هاوس", "جيم", "مدرستين", "حضانة", "مركز طبي", "مناطق شواء", "مول تجاري", "3 بوابات"],
  location: {
    text: "في أكتوبر الجديدة على طريق الواحات، جنب بادية والجامعات الكبرى.",
    distances: [
      { place: "جامعة MSA", time: "10 دقائق" },
      { place: "بادية", time: "10 دقائق" },
      { place: "مول مصر", time: "15 دقيقة" },
      { place: "مطار سفنكس", time: "30 دقيقة" },
    ],
    nearby: ["طريق الواحات", "المحور المركزي", "وصلة دهشور", "الشيخ زايد"],
    mapQuery: "West Courts New October Morshedy",
  },
  masterplan: img("wc/masterplan"),
  gallery: [img("wc/hero"), img("wc/courtyard"), img("wc/building"), img("wc/terrace"), img("wc/pool"), img("wc/clubhouse"), img("wc/retail")],
  featureImage: img("wc/courtyard"),
};

const lakefront: Project = {
  id: "lakefront",
  nameAr: "ليك فرونت",
  nameEn: "LAKEFRONT",
  area: "حدائق أكتوبر",
  hero: img("lf/hero"),
  tagline: "استلام فوري على البحيرات — 74% مساحات خضراء ومائية",
  about: [
    "ليك فرونت مجتمع متكامل ومسكون بالفعل في حدائق أكتوبر، أمام مؤسسة مجدي يعقوب للقلب مباشرة وبالقرب من مدينة زويل.",
    "المباني تشغل 26% فقط من مساحة المشروع، والـ 74% الباقية بحيرات صناعية ولاندسكيب وممشى للجري. المشروع يضم 1,053 وحدة سكنية ما بين شقق ودوبلكس، والاستلام فوري.",
  ],
  stats: [
    { value: "37", label: "فدان مساحة المشروع" },
    { value: "1,053", label: "وحدة سكنية" },
    { value: "74%", label: "خضرة وبحيرات" },
  ],
  startPrice: "7.7 مليون",
  priceNote: "حسب آخر أسعار المطور",
  plans: [{ title: "استلام فوري", down: "10%", years: "9", note: "استلم فورًا بمقدم 10% وتقسيط حتى 9 سنوات" }],
  units: [
    { name: "شقق", latin: "APARTMENTS", image: img("lf/g4"), chips: ["إطلالة على البحيرة", "استلام فوري"], price: "تبدأ من 7.7 مليون" },
    { name: "دوبلكس", latin: "DUPLEX", image: img("lf/real-3"), chips: ["مساحات كبيرة", "مقدم 10%"], price: "اطلب السعر" },
  ],
  lifestyle: [
    { title: "بحيرات صناعية", image: img("lf/g2") },
    { title: "مساحات خضراء", image: img("lf/g3") },
    { title: "مسكون وجاهز", image: img("lf/real-2") },
    { title: "ممشى وجري", image: img("lf/g7") },
  ],
  amenities: ["بحيرات صناعية", "ممشى للجري", "جيم", "مول تجاري", "مطاعم وكافيهات", "حضانة", "مركز طبي", "مسجد", "أمن 24 ساعة", "جراج"],
  location: {
    text: "في حدائق أكتوبر أمام مؤسسة مجدي يعقوب للقلب، وقريب من مدينة زويل للعلوم والتكنولوجيا.",
    distances: [
      { place: "مؤسسة مجدي يعقوب", time: "أمامه" },
      { place: "مدينة زويل", time: "دقائق" },
      { place: "محور 26 يوليو", time: "دقائق" },
    ],
    nearby: ["حدائق أكتوبر", "طريق الفيوم", "نادي الزمالك الجديد", "الشيخ زايد"],
    mapQuery: "Lakefront Compound Hadayek October Morshedy",
  },
  masterplan: img("lf/masterplan"),
  gallery: [img("lf/hero"), img("lf/g2"), img("lf/g5"), img("lf/real-1"), img("lf/real-2"), img("lf/real-3"), img("lf/g8"), img("lf/g9")],
  featureImage: img("lf/g5"),
};

const landmark: Project = {
  id: "landmark",
  nameAr: "لاند مارك",
  nameEn: "LANDMARK",
  area: "مدينة نصر",
  hero: img("lm/hero"),
  tagline: "في قلب القاهرة بين مدينة نصر والتجمع ومصر الجديدة",
  about: [
    "لاند مارك مشروع سكني وتجاري متكامل على مساحة 62,760 م² في مدينة نصر، بين القاهرة الجديدة ومصر الجديدة، على بعد دقائق من كايرو فستيفال سيتي وسيتي سنتر ألماظة والطريق الدائري.",
    "المشروع فيه 4,928 وحدة سكنية موزعة على 17 برج، و5 حمامات سباحة، ومداخل رخام بتصميم فندقي. ومتاح نظامين: مقدم 5%، أو استلام فوري بمقدم 15%.",
  ],
  stats: [
    { value: "62,760", label: "م² مساحة المشروع" },
    { value: "4,928", label: "وحدة سكنية" },
    { value: "17", label: "برج سكني" },
  ],
  startPrice: "3.5 مليون",
  plans: [
    { title: "تقسيط", down: "5%", years: "8", note: "مقدم 5% وتقسيط على 8 سنوات" },
    { title: "استلام فوري", down: "15%", years: "8", note: "استلم فورًا بمقدم 15% وتقسيط 8 سنوات" },
  ],
  units: [
    { name: "استوديو", latin: "STUDIO", image: img("lm/real-5"), chips: ["مقدم 5%", "تقسيط 8 سنين"], price: "يبدأ من 3.5 مليون" },
    { name: "شقة غرفتين", latin: "2 BEDROOMS", image: img("lm/real-14"), chips: ["استلام فوري متاح", "مقدم 5%"], price: "اطلب السعر" },
    { name: "شقة 3 غرف", latin: "3 BEDROOMS", image: img("lm/real-2"), chips: ["استلام فوري متاح", "مقدم 5%"], price: "اطلب السعر" },
  ],
  lifestyle: [
    { title: "5 حمامات سباحة", image: img("lm/real-13") },
    { title: "مداخل رخام", image: img("lm/real-7") },
    { title: "عمارة مميزة", image: img("lm/real-19") },
    { title: "كورتات خضراء", image: img("lm/real-10") },
  ],
  amenities: ["5 حمامات سباحة", "جيم", "سبا", "محلات تجارية", "مطاعم وكافيهات", "مناطق أطفال", "أمن 24 ساعة", "جراج", "Vodafone Home"],
  location: {
    text: "في مدينة نصر على محور المشير طنطاوي، دقائق من شارع التسعين والتجمع الخامس.",
    distances: [
      { place: "كايرو فستيفال سيتي", time: "دقائق" },
      { place: "سيتي سنتر ألماظة", time: "دقائق" },
      { place: "التجمع الخامس", time: "5 دقائق" },
      { place: "مطار القاهرة", time: "10 دقائق" },
    ],
    nearby: ["محور المشير طنطاوي", "الطريق الدائري", "شارع التسعين", "مصر الجديدة"],
    mapQuery: "Landmark Morshedy Nasr City",
  },
  gallery: [img("lm/real-2"), img("lm/real-17"), img("lm/real-11"), img("lm/real-19"), img("lm/real-13"), img("lm/real-4"), img("lm/real-16"), img("lm/real-9")],
  featureImage: img("lm/real-11"),
};

const zahra: Project = {
  id: "zahra",
  nameAr: "زهرة",
  nameEn: "ZAHRA",
  area: "الساحل الشمالي – العلمين",
  hero: img("zh/hero"),
  tagline: "1000 فدان على الكيلو 124 — 200 حمام سباحة ولاجونات للسباحة",
  about: [
    "زهرة من معمار المرشدي على الكيلو 124 بالساحل الشمالي في العلمين: وجهة للسكن طول السنة مش للصيف بس، على مساحة 1000 فدان.",
    "المباني 14% فقط من المساحة، والـ 86% لاندسكيب ومسطحات مائية فيها 200 حمام سباحة ولاجونات تقدر تعوم فيها. وفيه Northed، الستريب التجاري، و AKTI، منطقة الترفيه اللي فيها أول عرض دولفين في الساحل وجو كارت وجزر ترفيهية.",
  ],
  stats: [
    { value: "1000", label: "فدان مساحة المشروع" },
    { value: "86%", label: "لاندسكيب ومياه" },
    { value: "200", label: "حمام سباحة" },
  ],
  startPrice: "4.5 مليون",
  plans: [{ title: "نظام التقسيط", down: "5%", years: "10", note: "مقدم 5% وتقسيط يصل إلى 10 سنوات" }],
  units: [
    { name: "شاليه غرفة", latin: "1 BEDROOM CHALET", image: img("zh/g10"), chips: ["على اللاجون", "مقدم 5%"], price: "يبدأ من 4.5 مليون" },
    { name: "شاليه غرفتين", latin: "2 BEDROOMS CHALET", image: img("zh/g8"), chips: ["تقسيط 10 سنين", "مقدم 5%"], price: "اطلب السعر" },
    { name: "شاليه 3 غرف", latin: "3 BEDROOMS CHALET", image: img("zh/g14"), chips: ["تقسيط 10 سنين", "مقدم 5%"], price: "اطلب السعر" },
  ],
  lifestyle: [
    { title: "لاجونات للسباحة", image: img("zh/g5") },
    { title: "الشاطئ", image: img("zh/g4") },
    { title: "Northed التجاري", image: img("zh/g13") },
    { title: "AKTI للترفيه", image: img("zh/g9") },
  ],
  amenities: ["200 حمام سباحة", "لاجونات للسباحة", "شاطئ", "AKTI للترفيه", "عرض دولفين", "جو كارت", "مطاعم وكافيهات", "سبا", "جيم", "ممرات دراجات", "فنادق بوتيك", "شواحن سيارات كهربائية"],
  location: {
    text: "على الكيلو 124 طريق الساحل الشمالي (إسكندرية – مطروح) في العلمين.",
    distances: [
      { place: "مارينا العلمين", time: "10 دقائق" },
      { place: "مراسي", time: "10 دقائق" },
      { place: "العلمين الجديدة", time: "دقائق" },
      { place: "مطار العلمين", time: "40 دقيقة" },
    ],
    nearby: ["سيدي عبد الرحمن", "العلمين الجديدة", "مراسي", "القرية الدبلوماسية"],
    mapQuery: "Zahra North Coast Morshedy",
  },
  gallery: [img("zh/hero"), img("zh/g1"), img("zh/g2"), img("zh/g6"), img("zh/g7"), img("zh/g12"), img("zh/akti-show"), img("zh/dolphin")],
  featureImage: img("zh/g6"),
};

// Axis Admin — project facts from the developer's official page; local imagery supplied by the user:
// https://crmapp.morshedy.com/en/axisadmin
// Commercial terms supplied by the user.
const axisImages = [
  img("axis/hero"), img("axis/real-3"), img("axis/real-2"), img("axis/real-7"),
  img("axis/real-6"), img("axis/real-5"), img("axis/real-4"), img("axis/real-1"),
  img("axis/lobby-render-1"), img("axis/lobby-render-2"),
];
const axis: Project = {
  id: "axis-admin", nameAr: "أكسيس أدمن", nameEn: "AXIS ADMIN",
  area: "القطامية – جراند جيت", hero: axisImages[0],
  administrative: true, quoteOnly: false,
  tagline: "مكاتب إدارية بمساحات من 102 إلى 355 م² داخل جراند جيت، بإطلالة على محور حسب الله الكفراوي.",
  about: [
    "أكسيس أدمن من معمار المرشدي، مبنى إداري داخل جراند جيت بالقطامية، على مساحة 2,923 م²، بتصميم معماري من المكتب الإسباني VDP.",
    "يضم المبنى 12 طابقًا و15 وحدة إدارية في كل طابق وفق وصف المطور، بالإضافة إلى مستويين لانتظار السيارات ومنطقة تجارية بالدور الأرضي. واجهات زجاجية عاكسة تسمح بدخول الإضاءة الطبيعية إلى مساحات العمل.",
  ],
  stats: [{value: "102–355", label: "م² مساحات المكاتب"}, {value: "2,923", label: "م² مساحة المشروع"}, {value: "12", label: "طابقًا"}],
  startPrice: "9 مليون", plans: [{ title: "نظام التقسيط", down: "10%", years: "6", note: "مقدم 10% وتقسيط على 6 سنوات — اطلب جدول السداد الفعلي حسب الوحدة المتاحة." }],
  units: [
    {name: "مكتب إداري — مساحات تبدأ من 102 م²", latin: "OFFICE SPACE", image: axisImages[1], chips: ["من 102 م²", "استفسر عن المتاح"], price: "اطلب السعر"},
    {name: "مكتب إداري — مساحات حتى 355 م²", latin: "OFFICE SPACE", image: axisImages[2], chips: ["حتى 355 م²", "استفسر عن المتاح"], price: "اطلب السعر"},
  ],
  lifestyle: [{title: "تصميم معماري VDP", image: axisImages[0]}, {title: "واجهات زجاجية", image: axisImages[2]}, {title: "اللوبي — صورة حقيقية", image: axisImages[3]}, {title: "مبنى إداري متكامل", image: axisImages[4]}],
  amenities: ["مكاتب إدارية", "مستويان للجراج", "منطقة تجارية أرضية", "واجهات زجاجية", "إضاءة طبيعية", "تصميم VDP"],
  location: {text: "داخل جراند جيت بالقطامية، بإطلالة على محور حسب الله الكفراوي.", distances: [], nearby: ["جراند جيت", "محور حسب الله الكفراوي", "القطامية"], mapQuery: "Grand Gate Morshedy Kattameya Egypt"},
  gallery: [...axisImages.slice(1, 8), axisImages[0], ...axisImages.slice(8)],
  galleryLabels: ["صورة حقيقية — الواجهة", "صورة حقيقية — الواجهة", "صورة حقيقية — اللوبي", "صورة حقيقية — المبنى", "صورة حقيقية — المدخل", "صورة حقيقية — الواجهة الجانبية", "صورة حقيقية — الواجهة", "تصور معماري — الواجهة", "تصور معماري — اللوبي", "تصور معماري — اللوبي"],
  floorplan: img("axis/floorplan"), featureImage: axisImages[1],
};

// Skyline — sales terms supplied by the client; project figures and artwork from SKYLINE SALES KIT.
const skyline: Project = {
  id: "skyline", nameAr: "سكاي لاين", nameEn: "SKYLINE",
  area: "القاهرة الجديدة – طريق القطامية", hero: img("skyline/hero"),
  tagline: "مدينة سكنية وترفيهية متكاملة في مبنى متعدد الاستخدامات يطمح لتحقيق رقم قياسي عالمي في موسوعة جينيس، وفقًا للمطور.",
  about: [
    "سكاي لاين من معمار المرشدي بالقاهرة الجديدة على طريق القطامية، مشروع متعدد الاستخدامات يجمع السكن والتسوق والترفيه والخدمات في وجهة واحدة.",
    "وفقًا للبروشور، يضم المشروع 11,000 وحدة سكنية و2,000 وحدة إدارية و400 متجر، ويقدم مفهوم Sky Park وحمامات سباحة Infinity على الأسطح ضمن التصميم المخطط للمشروع.",
  ],
  stats: [{value: "11,000", label: "وحدة سكنية"}, {value: "400", label: "متجر"}, {value: "40–120", label: "م² نماذج سكنية"}],
  startPrice: "2.5 مليون", plans: [{title: "نظام التقسيط", down: "", years: "10", note: "تقسيط على 10 سنوات — اطلب تفاصيل المقدم وجدول السداد حسب الوحدة المتاحة"}],
  units: [
    {name: "استوديو", latin: "STUDIO", image: img("skyline/studio"), chips: ["نموذج 40 م²", "برج A3"], price: "اطلب السعر"},
    {name: "شقة غرفة واحدة", latin: "1 BEDROOM", image: img("skyline/one-bed"), chips: ["نموذج 65 م²", "برج A3"], price: "اطلب السعر"},
    {name: "شقة غرفتين", latin: "2 BEDROOMS", image: img("skyline/two-bed"), chips: ["نموذج 90 م²", "برج A3"], price: "اطلب السعر"},
    {name: "شقة 3 غرف", latin: "3 BEDROOMS", image: img("skyline/three-bed"), chips: ["نموذج 120 م²", "برج A3"], price: "اطلب السعر"},
  ],
  lifestyle: [{title: "Infinity Pool وSky Park", image: img("skyline/pool")}, {title: "جيم", image: img("skyline/gym")}, {title: "سينما", image: img("skyline/cinema")}, {title: "التسوق", image: img("skyline/shopping")}, {title: "هايبر ماركت", image: img("skyline/hypermarket")}, {title: "حضانة", image: img("skyline/nursery")}, {title: "منطقة ألعاب أطفال", image: img("skyline/kids")}, {title: "Executive Club", image: img("skyline/club")}],
  amenities: ["حمامات سباحة على الروف", "Sky Park", "جيم", "سينما", "هايبر ماركت", "محلات تجارية", "حضانة", "منطقة ألعاب أطفال", "كلوب هاوس", "Executive Club"],
  location: {text: "على طريق القطامية بالقاهرة الجديدة. الأزمنة التالية تقديرية حسب البروشور.", distances: [{place: "العاصمة الإدارية الجديدة", time: "20 دقيقة"}, {place: "مصر الجديدة", time: "15 دقيقة"}, {place: "مطار القاهرة الدولي", time: "14 دقيقة"}], nearby: ["القطامية", "القاهرة الجديدة"], mapQuery: "Skyline Morshedy Kattameya Cairo Egypt"},
  masterplan: img("skyline/masterplan"),
  gallery: [img("skyline/pool"), img("skyline/tower"), img("skyline/shopping"), img("skyline/gym"), img("skyline/cinema"), img("skyline/kids"), img("skyline/club"), img("skyline/hypermarket")],
  galleryLabels: ["تصور معماري — حمامات السباحة", "تصور معماري — البرج", "تصور معماري — التسوق", "تصور معماري — الجيم", "تصور معماري — السينما", "تصور معماري — الأطفال", "تصور معماري — النادي", "تصور معماري — الهايبر ماركت"],
  featureImage: img("skyline/pool"),
};

// ============================================================
//  الصفحات
// ============================================================

export const PAGES: LandingPage[] = [
  {
    slug: "kattameya-gate-rayhanah-avenue",
    title: "قطامية جيت و ريحانة أفينيو | معمار المرشدي — أسعار وأنظمة سداد",
    description: "قطامية جيت بمقدم 5% وتقسيط 8 سنوات من 4 مليون، وريحانة أفينيو زهراء المعادي استلام فوري بمقدم 10% وتقسيط 10 سنوات من 5 مليون — معمار المرشدي.",
    keywords: ["قطامية جيت", "كمبوند قطامية جيت", "ريحانة افينيو", "ريحانة افينيو زهراء المعادي", "معمار المرشدي", "شقق زهراء المعادي استلام فوري"],
    h1a: "قطامية جيت و ريحانة أفينيو",
    h1b: "من معمار المرشدي",
    pill: "القطامية • زهراء المعادي",
    heroImage: img("kg/hero"),
    projects: [kattameyaGate, rayhanah],
    faq: [
      { q: "ما أسعار قطامية جيت؟", a: "الأسعار تبدأ من 4 مليون جنيه بمقدم 5% وتقسيط على 8 سنوات، والوحدات من الاستوديو حتى 3 غرف. الأسعار استرشادية وبتتغير، فسجّل بياناتك عشان توصلك آخر أسعار." },
      { q: "هل ريحانة أفينيو استلام فوري؟", a: "أيوه، ريحانة أفينيو في زهراء المعادي استلام فوري بمقدم 10% وتقسيط على 10 سنوات، والأسعار تبدأ من 5 مليون جنيه." },
      { q: "فين موقع ريحانة أفينيو؟", a: "في قلب زهراء المعادي أمام نادي وادي دجلة مباشرة، وقريب من كارفور المعادي والطريق الدائري." },
      { q: "فين موقع قطامية جيت؟", a: "على طريق القطامية – العين السخنة، دقائق من القاهرة الجديدة والمعادي ومطار القاهرة." },
      { q: "إيه المساحات المتاحة؟", a: "قطامية جيت من 47 م² إلى 156 م²، وريحانة أفينيو من 73 م² إلى 234 م²، والمتاح في الاتنين استوديو وغرفتين و3 غرف." },
    ],
  },
  {
    slug: "west-courts-lakefront",
    title: "ويست كورتس و ليك فرونت أكتوبر | معمار المرشدي — أسعار وأنظمة سداد",
    description: "ويست كورتس أكتوبر الجديدة بمقدم 5% وتقسيط 10 سنوات من 3 مليون، وليك فرونت حدائق أكتوبر استلام فوري بمقدم 10% وتقسيط 9 سنوات — معمار المرشدي.",
    keywords: ["ويست كورتس", "ويست كورت اكتوبر", "ليك فرونت", "ليك فرونت اكتوبر", "معمار المرشدي اكتوبر", "شقق استلام فوري حدائق اكتوبر"],
    h1a: "ويست كورتس و ليك فرونت",
    h1b: "معمار المرشدي في أكتوبر",
    pill: "أكتوبر الجديدة • حدائق أكتوبر",
    heroImage: img("lf/hero"),
    projects: [westCourts, lakefront],
    faq: [
      { q: "ما أسعار ويست كورتس؟", a: "الأسعار تبدأ من 3 مليون جنيه بمقدم 5% وتقسيط على 10 سنوات، والوحدات غرفة وغرفتين و3 غرف." },
      { q: "هل ليك فرونت استلام فوري؟", a: "أيوه، ليك فرونت كمبوند مسكون وجاهز، والاستلام فوري بمقدم 10% وتقسيط حتى 9 سنوات." },
      { q: "فين موقع ويست كورتس؟", a: "في أكتوبر الجديدة على طريق الواحات، 10 دقائق من جامعة MSA وبادية، و15 دقيقة من مول مصر." },
      { q: "فين موقع ليك فرونت؟", a: "في حدائق أكتوبر أمام مؤسسة مجدي يعقوب للقلب، وقريب من مدينة زويل." },
      { q: "إيه الخدمات في ويست كورتس؟", a: "نادي رياضي فيه تنس وبادل وكورة وباسكت، وحمامات سباحة، وكلوب هاوس، وجيم، ومدرستين، وحضانة، ومركز طبي، ومنطقة تجارية منفصلة." },
    ],
  },
  {
    slug: "landmark-nasr-city",
    title: "لاند مارك مدينة نصر | معمار المرشدي — مقدم 5% أو استلام فوري",
    description: "لاند مارك مدينة نصر من معمار المرشدي: أسعار تبدأ من 3.5 مليون، مقدم 5% وتقسيط 8 سنوات، أو استلام فوري بمقدم 15% وتقسيط 8 سنوات.",
    keywords: ["لاند مارك مدينة نصر", "كمبوند لاند مارك", "دجلة لاند مارك", "معمار المرشدي مدينة نصر", "شقق مدينة نصر استلام فوري"],
    h1a: "لاند مارك مدينة نصر",
    h1b: "استلام فوري أو مقدم 5%",
    pill: "مدينة نصر • محور المشير",
    heroImage: img("lm/hero"),
    projects: [landmark],
    faq: [
      { q: "ما أسعار لاند مارك مدينة نصر؟", a: "الأسعار تبدأ من 3.5 مليون جنيه، والوحدات استوديو وغرفتين و3 غرف." },
      { q: "إيه أنظمة السداد في لاند مارك؟", a: "متاح نظامين: مقدم 5% وتقسيط على 8 سنوات، أو استلام فوري بمقدم 15% وتقسيط على 8 سنوات." },
      { q: "فين موقع لاند مارك؟", a: "في مدينة نصر على محور المشير طنطاوي، بين القاهرة الجديدة ومصر الجديدة، ودقائق من كايرو فستيفال سيتي وسيتي سنتر ألماظة والدائري." },
      { q: "كام وحدة في المشروع؟", a: "4,928 وحدة سكنية في 17 برج على مساحة 62,760 م²، مع 5 حمامات سباحة." },
    ],
  },
  {
    slug: "zahra-north-coast",
    title: "زهرة الساحل الشمالي | معمار المرشدي — شاليهات من 4.5 مليون",
    description: "زهرة الساحل الشمالي من معمار المرشدي على الكيلو 124 العلمين: شاليهات بأسعار تبدأ من 4.5 مليون، مقدم 5% وتقسيط يصل إلى 10 سنوات.",
    keywords: ["زهرة الساحل الشمالي", "زهراء الساحل الشمالي", "قرية زهرة المرشدي", "زهرة العلمين", "شاليهات الساحل الشمالي تقسيط"],
    h1a: "زهرة الساحل الشمالي",
    h1b: "من معمار المرشدي",
    pill: "الكيلو 124 • العلمين",
    heroImage: img("zh/hero"),
    projects: [zahra],
    faq: [
      { q: "ما أسعار زهرة الساحل الشمالي؟", a: "الأسعار تبدأ من 4.5 مليون جنيه بمقدم 5% وتقسيط يصل إلى 10 سنوات." },
      { q: "فين موقع زهرة؟", a: "على الكيلو 124 طريق الساحل الشمالي في العلمين، 10 دقائق من مارينا العلمين ومراسي." },
      { q: "إيه اللي يميز زهرة؟", a: "86% من المساحة لاندسكيب ومياه، و200 حمام سباحة، ولاجونات للسباحة، ومنطقة AKTI للترفيه فيها عرض دولفين وجو كارت، والستريب التجاري Northed." },
      { q: "هل زهرة للصيف بس؟", a: "لا، زهرة متصممة كوجهة للسكن طول السنة، بخدمات وشواحن سيارات كهربائية وفنادق بوتيك." },
    ],
  },
  {
    slug: "axis", title: "أكسيس أدمن القطامية | مكاتب إدارية من 9 مليون | معمار المرشدي",
    description: "مكاتب إدارية في AXIS Admin بالقطامية من 9 مليون جنيه، مقدم 10% وتقسيط على 6 سنوات. مساحات من 102 إلى 355 م².",
    keywords: ["اكسيس المرشدي", "أكسيس أدمن", "Axis Admin Morshedy", "مكاتب إدارية القطامية", "اكسيس معمار المرشدي"],
    h1a: "AXIS Admin | أكسيس أدمن", h1b: "مكاتب إدارية من 9 مليون جنيه", pill: "القطامية • جراند جيت", heroImage: axis.hero, projects: [axis],
    faq: [
      {q: "فين موقع أكسيس أدمن؟", a: "داخل جراند جيت بالقطامية، بإطلالة على محور حسب الله الكفراوي."},
      {q: "إيه مساحات المكاتب؟", a: "المساحات المعلنة من المطور تبدأ من 102 م² وتصل إلى 355 م²؛ تواصل لمعرفة الوحدات المتاحة حاليًا."},
      {q: "هل يوجد مكتب بمساحة 103 متر؟", a: "يوضح مخطط الدور الأول الوحدة رقم 15 بمساحة 103 م²، تواصل للتأكد من توافرها وسعرها الحالي."},
      {q: "إيه الأسعار وأنظمة السداد؟", a: "الأسعار تبدأ من 9 مليون جنيه، بمقدم 10% وتقسيط على 6 سنوات. تواصل لمعرفة السعر وجدول السداد الفعلي للوحدة المتاحة."},
      {q: "هل يوجد جراج؟", a: "يضم المبنى مستويين مخصصين لانتظار السيارات وفق وصف المطور."},
    ],
  },
  {
    slug: "skyline", title: "سكاي لاين المرشدي | شقق من 2.5 مليون وتقسيط 10 سنوات",
    description: "سكاي لاين معمار المرشدي بالقاهرة الجديدة على طريق القطامية. أسعار تبدأ من 2.5 مليون جنيه وتقسيط على 10 سنوات. استوديو وغرفة وغرفتين و3 غرف.",
    keywords: ["سكاي لاين المرشدي", "سكاي لاين القطامية", "Skyline Morshedy", "شقق سكاي لاين", "سكاي لاين معمار المرشدي"],
    h1a: "SKYLINE | سكاي لاين", h1b: "أسعار تبدأ من 2.5 مليون جنيه", pill: "القاهرة الجديدة • طريق القطامية", heroImage: skyline.hero, projects: [skyline],
    faq: [
      {q: "ما أسعار سكاي لاين؟", a: "الأسعار تبدأ من 2.5 مليون جنيه. تواصل لمعرفة أحدث الأسعار والوحدات المتاحة."},
      {q: "ما نظام التقسيط؟", a: "تقسيط على 10 سنوات، وتفاصيل المقدم وجدول السداد حسب الوحدة والعرض الحالي."},
      {q: "ما أنواع الوحدات ومساحاتها؟", a: "استوديو وغرفة وغرفتين و3 غرف. يعرض البروشور نماذج في برج A3 بمساحات 40 و65 و90 و120 م² على الترتيب. التوافر حسب العرض الحالي."},
      {q: "أين يقع سكاي لاين؟", a: "على طريق القطامية بالقاهرة الجديدة."},
      {q: "هل المشروع داخل موسوعة جينيس؟", a: "يصف المطور سكاي لاين بأنه مشروع مرشح لتحقيق رقم قياسي عالمي في موسوعة جينيس؛ وليس رقمًا قياسيًا مؤكدًا."},
    ],
  },
];

export const getPage = (slug: string) => PAGES.find((p) => p.slug === slug);

export const waLink = (msg: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
