/** Other names people use when searching for each page. Only work the company actually lists. */
export const synonyms: Record<string, { en: string[]; ar: string[] }> = {
  "/": {
    en: ["IT services", "IT solutions", "digital solutions", "digital services", "software solutions", "technology solutions", "IT solutions company", "software house", "software company", "IT firm"],
    ar: ["خدمات تقنية المعلومات", "حلول تقنية المعلومات", "حلول رقمية", "خدمات رقمية", "حلول برمجية", "حلول تقنية", "شركة حلول تقنية", "شركة برمجة", "شركة برمجيات", "شركة تقنية"],
  },
  "/services/": {
    en: ["IT services", "IT solutions", "digital solutions", "digital services", "software solutions", "software services", "technology services", "business solutions"],
    ar: ["خدمات تقنية المعلومات", "حلول تقنية المعلومات", "الحلول الرقمية", "الخدمات الرقمية", "الحلول البرمجية", "خدمات البرمجة", "الخدمات التقنية", "حلول الأعمال"],
  },
  "/services/web-development/": {
    en: ["website design", "web design company", "website development", "corporate website", "company website", "web application development"],
    ar: ["تصميم مواقع", "شركة تصميم مواقع", "برمجة مواقع", "تصميم موقع شركة", "تصميم موقع إلكتروني", "تطوير تطبيقات الويب"],
  },
  "/services/mobile-app-development/": {
    en: ["app development company", "mobile app design", "Android app development", "iOS app development", "iPhone app developers"],
    ar: ["برمجة تطبيقات", "شركة برمجة تطبيقات", "تصميم تطبيقات الجوال", "تطبيقات أندرويد", "تطبيقات آيفون"],
  },
  "/services/custom-software-development/": {
    en: ["software house", "bespoke software", "business software development", "software development company", "management system development"],
    ar: ["شركة برمجيات", "برمجة أنظمة", "برمجة خاصة", "تطوير أنظمة الأعمال", "برنامج إداري مخصص"],
  },
  "/services/business-process-automation/": {
    en: ["workflow automation", "office automation", "approval system", "digital workflows", "process automation software"],
    ar: ["أتمتة العمليات", "أتمتة المكاتب", "نظام الموافقات", "سير العمل الإلكتروني", "أتمتة الأعمال"],
  },
  "/services/crm-development/": {
    en: ["CRM software", "customer management system", "sales tracking system", "lead management software", "custom CRM"],
    ar: ["نظام CRM", "نظام إدارة العملاء", "برنامج متابعة المبيعات", "إدارة العملاء المحتملين", "برنامج خدمة العملاء"],
  },
  "/services/erp-solutions/": {
    en: ["ERP system", "ERP software company", "accounting and inventory system", "enterprise resource planning", "ERP integration"],
    ar: ["نظام ERP", "نظام تخطيط موارد المؤسسات", "برنامج محاسبة ومخزون", "شركة أنظمة ERP", "ربط نظام ERP"],
  },
  "/services/business-intelligence/": {
    en: ["Power BI consultant", "dashboard development", "data analytics services", "management reporting", "BI company"],
    ar: ["لوحات التحكم", "تحليل البيانات", "تقارير الإدارة", "خدمات Power BI", "شركة ذكاء أعمال"],
  },
  "/services/data-platform-development/": {
    en: ["data warehouse", "data engineering services", "data pipelines", "database development", "data integration"],
    ar: ["مستودع البيانات", "هندسة البيانات", "تطوير قواعد البيانات", "دمج البيانات", "منصة بيانات"],
  },
  "/services/it-business-analysis/": {
    en: ["business analyst services", "requirements analysis", "system analysis", "process mapping", "software requirements document"],
    ar: ["محلل أعمال", "تحليل المتطلبات", "تحليل الأنظمة", "رسم إجراءات العمل", "كراسة المتطلبات التقنية"],
  },
  "/services/it-project-management/": {
    en: ["IT project manager", "PMO services", "software project management", "project delivery", "vendor management"],
    ar: ["مدير مشاريع تقنية", "مكتب إدارة المشاريع", "إدارة مشاريع البرمجيات", "إدارة تسليم المشاريع", "إدارة الموردين"],
  },
  "/services/product-management/": {
    en: ["product manager services", "digital product development", "product roadmap", "MVP planning", "product discovery"],
    ar: ["إدارة المنتج", "تطوير المنتجات الرقمية", "خارطة طريق المنتج", "تخطيط النسخة الأولى", "دراسة فكرة المنتج"],
  },
  "/services/api-development-integration/": {
    en: ["API development", "system integration services", "software integration", "payment gateway integration", "third party API"],
    ar: ["تطوير API", "ربط الأنظمة", "ربط البرامج", "ربط بوابة الدفع", "واجهات برمجية"],
  },
  "/services/digital-transformation-consulting/": {
    en: ["digital transformation company", "IT consulting", "technology consultancy", "digital strategy", "IT roadmap"],
    ar: ["شركة تحول رقمي", "استشارات تقنية", "استشارات تقنية المعلومات", "استراتيجية رقمية", "خطة تقنية"],
  },
  "/services/seo-services/": {
    en: ["SEO company", "search engine optimization", "Google ranking service", "Arabic SEO", "website SEO"],
    ar: ["شركة سيو", "تحسين محركات البحث", "تصدر نتائج جوجل", "سيو عربي", "سيو المواقع"],
  },
  "/services/ecommerce-development/": {
    en: ["online store development", "e-commerce website design", "online shop", "ecommerce app", "payment gateway setup"],
    ar: ["تصميم متجر إلكتروني", "إنشاء متجر إلكتروني", "برمجة متاجر", "تطبيق متجر", "ربط الدفع الإلكتروني"],
  },
  "/services/ai-solutions/": {
    en: ["AI company", "artificial intelligence solutions", "AI chatbot development", "AI automation", "document data extraction"],
    ar: ["شركة ذكاء اصطناعي", "حلول AI", "برمجة شات بوت", "أتمتة بالذكاء الاصطناعي", "استخراج البيانات من المستندات"],
  },
};
