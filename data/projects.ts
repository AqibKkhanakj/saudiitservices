export type Project = {
  art: "fashion" | "health" | "website" | "store" | "erp" | "automation";
  features: { title: string; text: string }[];
  title: string;
  summary: string;
  facts: { label: string; text: string }[];
  service: { label: string; slug: string };
};

const fashionFeaturesEn = [
  { title: "Product catalogue", text: "Photos, sizes with a size guide, colours, search and filters." },
  { title: "Stock linked to stores", text: "One stock figure shared by the app and the shops." },
  { title: "Cart and payment", text: "Checkout with the payment methods your customers use." },
  { title: "Delivery or pickup", text: "Home delivery or collection from a store, with order tracking." },
  { title: "Offers and notifications", text: "Discounts, loyalty points and messages about new arrivals." },
  { title: "Admin panel and reports", text: "Manage products and orders, and see what sells." },
];

const fashionFeaturesAr = [
  { title: "كتالوج المنتجات", text: "صور ومقاسات مع دليل للمقاس وألوان وبحث وتصفية." },
  { title: "مخزون مرتبط بالمتاجر", text: "رصيد واحد يشترك فيه التطبيق والمعارض." },
  { title: "السلة والدفع", text: "إتمام الشراء بطرق الدفع التي يستخدمها عملاؤك." },
  { title: "التوصيل أو الاستلام", text: "توصيل للمنزل أو استلام من المتجر مع تتبع الطلب." },
  { title: "العروض والإشعارات", text: "خصومات ونقاط ولاء وتنبيهات بالمنتجات الجديدة." },
  { title: "لوحة التحكم والتقارير", text: "إدارة المنتجات والطلبات ومعرفة الأكثر مبيعًا." },
];

export const projectsEn: Project[] = [
  {
    art: "fashion",
    features: fashionFeaturesEn,
    title: "Mobile app and connected system for a fashion company",
    summary: "Our team designed and built a mobile app for a fashion company, developed the system that runs behind it, and connected the company's stores. The client continues to run it today with our support.",
    facts: [
      { label: "Client", text: "A fashion company" },
      { label: "What we built", text: "Mobile app, supporting system and store connections" },
      { label: "Today", text: "The client is still running the system, and we support it" },
    ],
    service: { label: "Mobile app development", slug: "mobile-app-development" },
  },
];

export const projectsAr: Project[] = [
  {
    art: "fashion",
    features: fashionFeaturesAr,
    title: "تطبيق جوال ونظام متكامل لشركة أزياء",
    summary: "صمم فريقنا وطور تطبيق جوال لشركة أزياء، وبنى النظام الذي يعمل خلفه، وربط متاجر الشركة به. وما زال العميل يشغله حتى اليوم بدعم منا.",
    facts: [
      { label: "العميل", text: "شركة أزياء" },
      { label: "ما أنجزناه", text: "تطبيق الجوال والنظام المساند وربط المتاجر" },
      { label: "الوضع الحالي", text: "ما زال العميل يستخدم النظام ونقدم له الدعم" },
    ],
    service: { label: "تطوير تطبيقات الجوال", slug: "mobile-app-development" },
  },
];

export const appStepsEn = [
  { title: "Understand the business", text: "Who will use the app, what they need to do, and which stores or systems it must talk to." },
  { title: "Design the screens", text: "Simple journeys in Arabic and English, agreed with you before development starts." },
  { title: "Build the app and back office", text: "iOS and Android app, server, and an admin panel for products, orders and users." },
  { title: "Connect your systems", text: "Stores, stock, payment and delivery services, depending on what your business uses." },
  { title: "Test and publish", text: "Testing on real devices, then release on the Apple App Store and Google Play." },
  { title: "Support after launch", text: "Fixes, operating system updates and new features as the business grows." },
];

export const appStepsAr = [
  { title: "فهم النشاط التجاري", text: "من سيستخدم التطبيق، وماذا يحتاج، وما المتاجر أو الأنظمة التي يجب ربطها." },
  { title: "تصميم الشاشات", text: "خطوات بسيطة بالعربية والإنجليزية تعتمدها قبل بدء التطوير." },
  { title: "بناء التطبيق ولوحة التحكم", text: "تطبيق iOS وأندرويد وخادم ولوحة لإدارة المنتجات والطلبات والمستخدمين." },
  { title: "ربط الأنظمة", text: "المتاجر والمخزون وخدمات الدفع والتوصيل حسب ما يستخدمه نشاطك." },
  { title: "الاختبار والنشر", text: "اختبار على أجهزة حقيقية ثم النشر في متجر أبل وجوجل بلاي." },
  { title: "الدعم بعد الإطلاق", text: "إصلاحات وتحديثات لأنظمة التشغيل ومزايا جديدة مع نمو عملك." },
];
