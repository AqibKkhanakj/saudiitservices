export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  published: string;
  intro: string;
  sections: { heading: string; blocks: ArticleBlock[] }[];
  faqs: { question: string; answer: string }[];
  source: { label: string; href: string };
};

const source = "https://almaal.org/website-design-cost-saudi";

export const websiteCostEn: Article = {
  slug: "website-cost-saudi-arabia",
  title: "How much does a website cost in Saudi Arabia?",
  seoTitle: "Website Cost in Saudi Arabia (2026 Price Guide)",
  description:
    "Website cost in Saudi Arabia: published starting prices from SAR 900 to SAR 15,000, yearly running costs, and what to check before you accept a quotation.",
  published: "2026-12-29",
  intro:
    "Published starting prices in Saudi Arabia run from about SAR 900 for a single page to SAR 15,000 for a site connected to other systems. Large custom platforms cost more. The right figure for you depends on the number of pages, the languages, and what the site has to do.",
  sections: [
    {
      heading: "Typical starting prices",
      blocks: [
        { type: "p", text: "These are starting prices that Saudi web companies had published when they were reviewed in November 2026. They are not official averages, they can change, and they are not our quotation." },
        { type: "table", head: ["Type of website", "Published starting price"], rows: [
          ["Single landing page", "SAR 900"],
          ["Basic company site, about 5 pages", "SAR 999 to 2,500"],
          ["Company site with more pages or custom design", "SAR 2,999 to 4,500"],
          ["Larger professional site with content panel and blog", "SAR 7,500 to 10,000"],
          ["Portal, or site connected to other systems", "SAR 15,000 and up"],
        ] },
      ],
    },
    {
      heading: "What changes the price",
      blocks: [
        { type: "list", items: [
          "Pages and content: who writes the text and supplies the photos matters as much as the page count.",
          "Arabic and English: a proper bilingual site needs a right-to-left layout and written Arabic, not only automatic translation.",
          "Design: a ready template is cheaper than a design made for your brand.",
          "Functions: booking, online payment, customer login, and stores all add work.",
          "Integration: connecting the site to ERP, CRM, or inventory needs analysis and testing.",
        ] },
      ],
    },
    {
      heading: "The yearly cost people forget",
      blocks: [
        { type: "p", text: "The build price is paid once. The domain, hosting, and maintenance come back every year. Published monthly plans start from about SAR 149 for managed hosting and SAR 300 for basic care." },
        { type: "p", text: "Example: a SAR 4,000 site with hosting at SAR 149 a month costs SAR 5,788 in the first year. Always compare the first-year total, not only the build price." },
      ],
    },
    {
      heading: "Seven questions to ask before you sign",
      blocks: [
        { type: "list", items: [
          "Is the domain registered in my company's name?",
          "Who owns the design and the code after final payment?",
          "How many pages, languages, and revision rounds are included?",
          "Who writes the Arabic and English content?",
          "What does hosting and support cost in the second year?",
          "Is basic search setup included, such as titles, a sitemap, and Google Search Console?",
          "Is VAT included in the price?",
        ] },
      ],
    },
    {
      heading: "Which option suits your business?",
      blocks: [
        { type: "list", items: [
          "New business: start with a small bilingual site that explains the service and makes contact easy.",
          "Established company: plan separate pages for each service and city, so customers can find the exact one they need.",
          "Company with internal systems: define the integration first, then price the website around it.",
        ] },
      ],
    },
  ],
  faqs: [
    { question: "How long does it take to build a website?", answer: "It depends on scope and on how quickly content is ready. A small company site is far quicker than a portal. Ask for a written schedule with dates for design, content, testing, and launch." },
    { question: "Is a cheap website a bad choice?", answer: "Not always. A low-cost template can suit a new business. Check who owns the domain, what happens in the second year, and whether the site can grow later." },
    { question: "Can you give me an exact price?", answer: "Yes, after we understand the pages, languages, and functions you need. We then confirm scope, timeline, and price in writing." },
  ],
  source: { label: "Published Saudi website prices, Almaal (reviewed 14 November 2026)", href: source },
};

export const websiteCostAr: Article = {
  slug: "website-cost-saudi-arabia",
  title: "كم تكلفة تصميم موقع إلكتروني في السعودية؟",
  seoTitle: "تكلفة تصميم موقع إلكتروني في السعودية 2026",
  description:
    "تكلفة تصميم موقع إلكتروني في السعودية: أسعار البداية المعلنة من 900 إلى 15,000 ريال، والتكاليف السنوية، وما يجب التأكد منه قبل قبول عرض السعر.",
  published: "2026-12-29",
  intro:
    "تبدأ الأسعار المعلنة في السعودية من نحو 900 ريال لصفحة واحدة، وتصل إلى 15,000 ريال لموقع مرتبط بأنظمة أخرى، وتزيد على ذلك في المنصات المخصصة الكبيرة. ويعتمد السعر المناسب لك على عدد الصفحات واللغات والوظائف المطلوبة.",
  sections: [
    {
      heading: "أسعار البداية حسب نوع الموقع",
      blocks: [
        { type: "p", text: "هذه أسعار بداية أعلنتها شركات سعودية وقت مراجعتها في نوفمبر 2026. وهي ليست متوسطات رسمية، وقد تتغير، ولا تمثل عرض سعر منا." },
        { type: "table", head: ["نوع الموقع", "سعر البداية المعلن"], rows: [
          ["صفحة هبوط واحدة", "900 ريال"],
          ["موقع تعريفي أساسي من 5 صفحات تقريباً", "من 999 إلى 2,500 ريال"],
          ["موقع شركة بصفحات أكثر أو تصميم خاص", "من 2,999 إلى 4,500 ريال"],
          ["موقع احترافي أكبر مع لوحة محتوى ومدونة", "من 7,500 إلى 10,000 ريال"],
          ["بوابة أو موقع مرتبط بأنظمة أخرى", "15,000 ريال فأكثر"],
        ] },
      ],
    },
    {
      heading: "ما الذي يغيّر السعر؟",
      blocks: [
        { type: "list", items: [
          "الصفحات والمحتوى: من يكتب النصوص ويوفر الصور لا يقل أهمية عن عدد الصفحات.",
          "العربية والإنجليزية: الموقع ثنائي اللغة يحتاج إلى تصميم من اليمين إلى اليسار ومحتوى عربي مكتوب، لا ترجمة آلية فقط.",
          "التصميم: القالب الجاهز أقل تكلفة من تصميم خاص بهويتك.",
          "الوظائف: الحجز والدفع الإلكتروني وحسابات العملاء والمتاجر تزيد حجم العمل.",
          "التكامل: ربط الموقع بنظام ERP أو CRM أو المخزون يحتاج إلى تحليل واختبار.",
        ] },
      ],
    },
    {
      heading: "التكلفة السنوية التي ينساها كثيرون",
      blocks: [
        { type: "p", text: "تدفع تكلفة البناء مرة واحدة، أما النطاق والاستضافة والصيانة فتتكرر كل سنة. وتبدأ الباقات الشهرية المعلنة من نحو 149 ريالاً للاستضافة المُدارة و300 ريال للعناية الأساسية." },
        { type: "p", text: "مثال: موقع بسعر 4,000 ريال مع استضافة بـ149 ريالاً شهرياً يكلف 5,788 ريالاً في السنة الأولى. لذلك قارن إجمالي السنة الأولى، لا سعر البناء وحده." },
      ],
    },
    {
      heading: "سبعة أسئلة قبل توقيع العقد",
      blocks: [
        { type: "list", items: [
          "هل النطاق مسجل باسم شركتي؟",
          "من يملك التصميم والكود بعد الدفعة الأخيرة؟",
          "كم عدد الصفحات واللغات وجولات التعديل المشمولة؟",
          "من يكتب المحتوى العربي والإنجليزي؟",
          "كم تكلفة الاستضافة والدعم في السنة الثانية؟",
          "هل يشمل العرض إعدادات البحث الأساسية مثل العناوين وخريطة الموقع وGoogle Search Console؟",
          "هل السعر شامل ضريبة القيمة المضافة؟",
        ] },
      ],
    },
    {
      heading: "أي خيار يناسب نشاطك؟",
      blocks: [
        { type: "list", items: [
          "نشاط جديد: ابدأ بموقع صغير بلغتين يشرح الخدمة ويسهّل التواصل.",
          "شركة قائمة: خصص صفحة لكل خدمة ومدينة ليصل العميل إلى ما يحتاجه مباشرة.",
          "شركة لديها أنظمة داخلية: حدد متطلبات التكامل أولاً، ثم سعّر الموقع بناءً عليها.",
        ] },
      ],
    },
  ],
  faqs: [
    { question: "كم يستغرق تصميم الموقع؟", answer: "يعتمد ذلك على حجم العمل وسرعة تجهيز المحتوى. الموقع التعريفي الصغير أسرع بكثير من البوابة. اطلب جدولاً مكتوباً لمراحل التصميم والمحتوى والاختبار والإطلاق." },
    { question: "هل الموقع الرخيص خيار سيئ؟", answer: "ليس دائماً. قد يناسب القالب منخفض التكلفة نشاطاً جديداً. تأكد من ملكية النطاق وتكلفة السنة الثانية وإمكانية التوسع لاحقاً." },
    { question: "هل يمكنكم تحديد سعر دقيق؟", answer: "نعم، بعد فهم الصفحات واللغات والوظائف المطلوبة، ثم نؤكد النطاق والمدة والسعر كتابياً." },
  ],
  source: { label: "أسعار المواقع المعلنة في السعودية، موقع المال (مراجعة 14 نوفمبر 2026)", href: source },
};
