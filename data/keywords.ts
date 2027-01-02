import { synonyms } from "@/data/synonyms";

/** Topic of each page, used to complete its search keywords in English and Arabic. */
const topics: Record<string, [string, string]> = {
  "/": ["IT company", "شركة تقنية معلومات"],
  "/about/": ["IT company", "شركة تقنية معلومات"],
  "/services/": ["IT services", "خدمات تقنية المعلومات"],
  "/industries/": ["industry software", "برمجيات القطاعات"],
  "/work/": ["software projects", "مشاريع برمجية"],
  "/blog/": ["IT guides", "أدلة تقنية"],
  "/contact/": ["IT company contact", "تواصل مع شركة برمجة"],
  "/quote/": ["software quotation", "عرض سعر برمجة"],
  "/privacy/": ["IT company", "شركة تقنية معلومات"],
  "/terms/": ["IT company", "شركة تقنية معلومات"],
  "/services/web-development/": ["web development", "تطوير المواقع"],
  "/services/mobile-app-development/": ["mobile app development", "تطوير تطبيقات الجوال"],
  "/services/custom-software-development/": ["custom software development", "تطوير برمجيات مخصصة"],
  "/services/business-process-automation/": ["business process automation", "أتمتة إجراءات العمل"],
  "/services/crm-development/": ["CRM system", "برنامج CRM"],
  "/services/erp-solutions/": ["ERP implementation", "برنامج ERP"],
  "/services/business-intelligence/": ["business intelligence", "ذكاء الأعمال"],
  "/services/data-platform-development/": ["data platform development", "تطوير منصات البيانات"],
  "/services/it-business-analysis/": ["IT business analysis", "تحليل الأعمال التقنية"],
  "/services/it-project-management/": ["IT project management", "إدارة مشاريع تقنية المعلومات"],
  "/services/product-management/": ["product management", "إدارة المنتجات الرقمية"],
  "/services/api-development-integration/": ["API integration", "تكامل الأنظمة"],
  "/services/digital-transformation-consulting/": ["digital transformation consulting", "استشارات التحول الرقمي"],
  "/services/seo-services/": ["SEO services", "خدمات تحسين محركات البحث"],
  "/services/ecommerce-development/": ["ecommerce development", "تطوير المتاجر الإلكترونية"],
  "/services/ai-solutions/": ["AI solutions", "حلول الذكاء الاصطناعي"],
  "/industries/retail/": ["retail software", "برنامج محلات التجزئة"],
  "/industries/logistics/": ["logistics software", "برنامج النقل والخدمات اللوجستية"],
  "/industries/healthcare/": ["healthcare software", "برنامج العيادات"],
  "/industries/hospitality/": ["hotel and restaurant software", "برنامج الفنادق والمطاعم"],
  "/industries/manufacturing/": ["manufacturing ERP", "برنامج المصانع"],
  "/industries/professional-services/": ["software for professional firms", "برنامج المكاتب المهنية"],
  "/industries/construction-real-estate/": ["construction software", "برنامج المقاولات والعقارات"],
  "/industries/education/": ["school software", "برنامج المدارس"],
  "/industries/energy/": ["software for energy contractors", "برمجيات قطاع الطاقة"],
  "/industries/financial-services/": ["software for financial services", "برمجيات الخدمات المالية"],
  "/industries/ecommerce/": ["ecommerce software", "برنامج المتاجر الإلكترونية"],
  "/industries/food-beverage/": ["restaurant and food software", "برنامج المطاعم والأغذية"],
  "/industries/automotive/": ["automotive workshop software", "برنامج ورش السيارات"],
  "/blog/ai-agents-business-saudi-arabia/": ["AI agents for business", "وكلاء الذكاء الاصطناعي للأعمال"],
  "/blog/pdpl-website-app-checklist/": ["PDPL compliance checklist", "نظام حماية البيانات الشخصية"],
  "/blog/zatca-wave-25-e-invoicing/": ["ZATCA Wave 25", "زاتكا الموجة 25"],
  "/blog/online-store-cost-saudi-arabia/": ["online store cost", "تكلفة المتجر الإلكتروني"],
  "/blog/ai-for-business-saudi-arabia/": ["AI for business", "الذكاء الاصطناعي للأعمال"],
  "/blog/erp-cost-saudi-arabia/": ["ERP cost", "تكلفة نظام ERP"],
  "/blog/power-bi-saudi-arabia/": ["Power BI dashboards", "لوحات Power BI"],
  "/blog/cloud-region-saudi-arabia/": ["cloud regions in Saudi Arabia", "المناطق السحابية في السعودية"],
};

export function pageKeywords(path: string, lang: "en" | "ar", own: string[] = []) {
  const topic = topics[path];
  const other = synonyms[path]?.[lang] ?? [];
  if (!topic || own.length >= 8) {
    const all = [...new Set([...own, ...other])];
    return all.length ? all : undefined;
  }
  const t = topic[lang === "en" ? 0 : 1];
  const extra =
    lang === "en"
      ? [`${t} Saudi Arabia`, `${t} Riyadh`, `${t} Jeddah`, `${t} Dammam`, `${t} Al Khobar`, `${t} KSA`]
      : [`${t} السعودية`, `${t} الرياض`, `${t} جدة`, `${t} الدمام`, `${t} الخبر`];
  const places = lang === "en" ? ["Saudi Arabia", "Riyadh", "Jeddah", "Dammam", "Al Khobar", "KSA"] : ["السعودية", "الرياض", "جدة", "الدمام", "الخبر"];
  const combos = other.flatMap((word) => places.map((place) => `${word} ${place}`));
  return [...new Set([...own, ...other, t, ...extra, ...combos])];
}
