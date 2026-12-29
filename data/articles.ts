export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type Article = {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  description: string;
  published: string;
  intro: string;
  sections: { heading: string; blocks: ArticleBlock[] }[];
  faqs: { question: string; answer: string }[];
  service: { label: string; slug: string };
  sources: { label: string; href: string }[];
};

const p = (text: string): ArticleBlock => ({ type: "p", text });
const list = (...items: string[]): ArticleBlock => ({ type: "list", items });
const table = (head: string[], ...rows: string[][]): ArticleBlock => ({ type: "table", head, rows });

const published = "2026-12-29";
const links = {
  cms: "https://cms.law/en/int/expert-guides/ai-regulation-scanner/kingdom-of-saudi-arabia",
  gowling: "https://gowlingwlg.com/en/insights-resources/articles/2026/saudi-arabias-proposed-pdpl-amendments",
  zatca: "https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx",
  kpmg: "https://kpmg.com/sa/en/insights/tax-insights/announcement-of-25th-wave-for-e-invoicing-phase-2-implementation.html",
  transines: "https://transines.com/odoo-cost-breakdown-saudi-arabia/",
  fortune: "https://www.fortunecode.org/en/prices/erp-cost",
  msPrice: "https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing",
  salla: "https://salla.com/pricing/",
  zid: "https://zid.sa/pricing/",
  storeGuide: "https://elmandouh.com/ecommerce-store-cost-saudi/",
  sbc: "https://scbc.gov.sa/en/eservices/details/4d6e9d30-e989-4940-08ce-08dbf015747a",
  ecommerceLaw: "https://misa.gov.sa/app/uploads/2025/07/E-Commerce-Law.pdf",
  msLicence: "https://learn.microsoft.com/en-us/power-bi/service-free-vs-pro",
};

export const articlesEn: Article[] = [
  {
    slug: "online-store-cost-saudi-arabia",
    title: "How much does an online store cost in Saudi Arabia: Salla, Zid, or your own?",
    shortTitle: "Online store cost",
    seoTitle: "Online Store Cost in Saudi Arabia: Salla, Zid or Custom",
    description: "Compare the cost of a Salla, Zid, or custom online store in Saudi Arabia: plan prices, payment fees, a worked first-year example, and what you need to open.",
    published,
    intro: "You can open a store on Salla or Zid for free and move to a paid plan from SAR 99 a month. A professional design on either one usually adds a few thousand riyals. A store built only for you starts at about SAR 10,000. Most new shops should start on a ready platform and build their own later, if they outgrow it.",
    sections: [
      { heading: "Salla and Zid prices", blocks: [
        table(["Plan level", "Salla", "Zid"],
          ["Free", "SAR 0", "SAR 0"],
          ["First paid plan", "SAR 99 a month, or 990 a year", "SAR 99 a month"],
          ["Second paid plan", "SAR 299 a month, or 2,990 a year", "SAR 299 a month"],
          ["Large stores", "Ask for a price", "Ask for a price"]),
        p("We checked both pricing pages in December 2026. The prices are almost the same, so choose by features: list the five things you need, such as your shipping company, instalment payment, or several warehouses, and see which plan includes them."),
      ] },
      { heading: "Design and custom build", blocks: [
        p("These ranges come from guides published in Saudi Arabia in 2026. They are estimates, not our quotation."),
        table(["Option", "One-time cost"],
          ["You set it up yourself on a free plan", "SAR 0"],
          ["Professional Salla store", "SAR 2,500 to 6,000"],
          ["Professional Zid store", "SAR 3,000 to 7,000"],
          ["WooCommerce with a ready template", "SAR 3,000 to 6,000"],
          ["Custom store built from scratch", "SAR 10,000 to 50,000 or more"]),
      ] },
      { heading: "Payment fees: the cost that grows with sales", blocks: [
        p("Every card payment has a fee. Salla lists 1% plus SAR 1 for mada, and 2.2% plus SAR 1 for credit cards. On a SAR 200 order that is SAR 3 with mada and SAR 5.40 with a credit card."),
        p("Instalment services such as Tabby and Tamara charge the store more, often between 4% and 8%. Check your profit margin before you turn them on."),
      ] },
      { heading: "Example: first year of a small shop", blocks: [
        p("A shop sells 100 orders a month at SAR 200 each, all paid by mada, on Salla's first paid plan:"),
        table(["Item", "First year"],
          ["Yearly plan", "SAR 990"],
          ["Payment fees: 1,200 orders at SAR 3", "SAR 3,600"],
          ["Professional design, lowest estimate", "SAR 2,500"],
          ["Total before products, shipping, and adverts", "SAR 7,090"]),
        p("Look at the second line. The fees cost more than three times the plan. Comparing platforms by monthly price alone misses the bigger number."),
      ] },
      { heading: "What you need before you open", blocks: [
        list("A valid commercial registration or freelance document.", "A bank account linked to that registration or document.", "A working store address. A social media page alone does not count.", "E-commerce authentication from the Saudi Business Center.", "Your name or store name, contact details, and registration number shown on the site.", "A clear return policy. In general a customer can cancel within seven days if the product is unused, with some exceptions."),
        p("Rules on who may hold each document differ by nationality and residency, so confirm your own case with the Saudi Business Center first. This is general information, not legal advice."),
      ] },
      { heading: "When is your own store worth it?", blocks: [
        list("Prices change by customer, quantity, or contract, as in wholesale.", "Stock has to match your ERP or branches in real time.", "The buying steps are unusual, such as made-to-order products or bookings.", "You have reached the limits of the top ready plan."),
        p("If none of these is true, spend the money on good photos, clear descriptions, and fast delivery. They sell more than custom code."),
      ] },
    ],
    faqs: [
      { question: "Is Salla better than Zid?", answer: "Neither is better for everyone. Their entry prices match. Open a free store on each, add three real products, and place a test order. You will know within a day which one suits you." },
      { question: "Can I move from Salla or Zid to my own store later?", answer: "Yes. Products and customers can usually be exported. Buy your own domain name from the first day, so your address and search results stay with you when you move." },
      { question: "Can I sell only through Instagram or WhatsApp?", answer: "They are good for finding customers, but official authentication needs an active store address. A small store with online payment also saves you from confirming every transfer by hand." },
    ],
    service: { label: "See our web development service", slug: "web-development" },
    sources: [{ label: "Salla: plans and prices", href: links.salla }, { label: "Zid: plans and prices", href: links.zid }, { label: "Elmandouh: store cost guide, 2026", href: links.storeGuide }, { label: "Saudi Business Center: e-commerce authentication", href: links.sbc }, { label: "E-Commerce Law (English translation)", href: links.ecommerceLaw }],
  },
  {
    slug: "ai-for-business-saudi-arabia",
    title: "How can a small business in Saudi Arabia start using AI?",
    shortTitle: "AI for business",
    seoTitle: "AI for Small Business in Saudi Arabia: Where to Start",
    description: "A plain guide to using AI in a Saudi business: seven useful tasks, what to keep away from AI tools, the privacy rules, and a 30-day starting plan.",
    published,
    intro: "Start with one boring task that your team repeats every day, such as answering the same customer questions or typing invoices into a system. Test AI on that single task for a month and measure the time saved. Buy bigger tools only after that.",
    sections: [
      { heading: "Seven tasks where AI helps first", blocks: [
        p("AI is strongest at reading, sorting, and drafting. A person should still approve the result."),
        table(["Task", "What AI does", "What a person still does"],
          ["Customer messages", "Drafts replies in Arabic and English", "Checks prices, dates, and promises"],
          ["Supplier invoices", "Reads the number, date, VAT, and total", "Approves before posting"],
          ["Quotations", "Prepares a first draft from your notes", "Sets the price and terms"],
          ["Meetings", "Writes a summary and task list", "Confirms who does what"],
          ["CVs and forms", "Sorts them by your criteria", "Makes the decision"],
          ["Sales data", "Points out unusual changes", "Finds the real reason"],
          ["Internal questions", "Finds answers in company documents", "Keeps the documents up to date"]),
      ] },
      { heading: "What not to give an AI tool", blocks: [
        p("Treat a public chat tool like a stranger who is good at writing. Do not paste in:"),
        list("Iqama, passport, or bank details", "Customer lists with names and phone numbers", "Salaries and employee files", "Contracts covered by confidentiality", "Passwords or system access keys"),
        p("If the task needs this kind of data, use a business version with a written agreement on where data is stored and who can see it."),
      ] },
      { heading: "What are the rules in Saudi Arabia?", blocks: [
        p("Saudi Arabia has no separate AI law at the time of writing. The Saudi Data and AI Authority (SDAIA) has published guidance on generative AI, and the Personal Data Protection Law applies whenever you handle personal data, with or without AI."),
        p("In October 2026 SDAIA also published draft changes to the data protection rules, including storing personal data inside the Kingdom. They were still a draft then, so check the current position before you choose a tool. This article is general information, not legal advice."),
      ] },
      { heading: "A 30-day plan", blocks: [
        list("Week 1: write down the tasks your team repeats most, and how long each one takes.", "Week 2: choose one task with low risk. Test it on 20 real examples with private details removed.", "Week 3: let two people use it daily. Record every mistake.", "Week 4: compare time saved with time spent fixing errors. Continue, change the task, or stop."),
        p("Example: if three people each spend 40 minutes a day typing invoices, that is 2 hours a day. Cutting it in half returns about 22 hours in a 22-day month. That number tells you how much a tool is worth paying for."),
      ] },
      { heading: "Three common mistakes", blocks: [
        list("Buying a chatbot before writing down the correct answers it should give.", "Letting AI send messages to customers with nobody checking.", "Starting with ten ideas at once, so none of them is measured."),
      ] },
    ],
    faqs: [
      { question: "Do I need a programmer to start?", answer: "Not for drafting, summaries, or translation. You need technical help when AI has to connect to your ERP, CRM, website, or WhatsApp." },
      { question: "Does AI work well in Arabic?", answer: "The leading tools handle formal Arabic well. Dialect, names, and industry terms need checking, so test with your own real messages." },
      { question: "Will AI replace my employees?", answer: "In a small company it usually removes parts of a job rather than the whole job. Checking, deciding, and dealing with customers stay with people." },
    ],
    service: { label: "See our business process automation service", slug: "business-process-automation" },
    sources: [{ label: "CMS: AI regulation in Saudi Arabia", href: links.cms }, { label: "Gowling WLG: proposed data protection changes, 2026", href: links.gowling }],
  },
  {
    slug: "erp-cost-saudi-arabia",
    title: "What is an ERP system, and what does it cost in Saudi Arabia?",
    shortTitle: "ERP cost",
    seoTitle: "ERP Cost in Saudi Arabia: Prices, ZATCA and When to Buy",
    description: "ERP explained simply for Saudi companies: what it does, signs you need one, published cost ranges in SAR, ZATCA Phase 2 dates, and mistakes to avoid.",
    published,
    intro: "ERP stands for enterprise resource planning. It is one system for sales, purchasing, stock, accounts, and payroll, so everyone works from the same numbers. For a small Saudi company, published setup estimates start at roughly SAR 19,000 to 35,000 and rise with users and modules.",
    sections: [
      { heading: "ERP in one example", blocks: [
        p("A customer buys 10 items. Without ERP, sales writes an invoice, the storekeeper updates a sheet, and the accountant types it all again. If one person forgets, the numbers no longer match."),
        p("With ERP, one invoice reduces the stock, records the revenue and VAT, and updates what the customer owes, all in the same step."),
      ] },
      { heading: "Five signs you need one", blocks: [
        list("Stock on the shelf never matches stock on the sheet.", "Month-end closing takes more than a week.", "The same data is typed in two or three places.", "You cannot say which product or branch makes money.", "Your invoicing tool cannot connect to ZATCA."),
        p("If none of these apply, good accounting software may be enough for now. An ERP bought too early becomes an expensive invoice printer."),
      ] },
      { heading: "How much does it cost?", blocks: [
        p("These are estimates published by ERP providers in Saudi Arabia during 2026, mostly for Odoo. They are not official averages and not our quotation. Providers count different things, so compare what each price includes."),
        table(["Company", "Published estimate"],
          ["Small, ready-made setup", "SAR 18,800 to 37,500, plus yearly licences"],
          ["Small, 1 to 10 users", "SAR 35,000 to 85,000 in the first year"],
          ["Medium, 11 to 50 users", "SAR 90,000 to 300,000 in the first year"],
          ["Large, more than 50 users", "SAR 350,000 and up in the first year"]),
        p("Four things move the price: number of users, number of modules, how much you customise, and the condition of your old data."),
      ] },
      { heading: "ZATCA: the date to know", blocks: [
        p("Phase 2 of e-invoicing requires your invoicing system to connect to ZATCA's Fatoora platform. Wave 25 covers businesses with VAT-taxable revenue above SAR 187,500 in 2022, 2023, 2024, or 2025. They must connect by 1 February 2027."),
        p("Ask any ERP provider to show you a live Phase 2 invoice, not only a slide that says it is supported."),
      ] },
      { heading: "How to avoid a failed project", blocks: [
        list("Write down how you work today before you watch any demo.", "Start with accounts, sales, and stock. Add the rest later.", "Clean the data first: remove duplicate items and old customers.", "Choose one person inside the company who owns the project.", "Run the old and new systems together for one month-end, then compare the totals."),
      ] },
    ],
    faqs: [
      { question: "What is the difference between ERP and accounting software?", answer: "Accounting software records money. ERP also manages stock, purchasing, projects, and people, and sends the results to accounting automatically." },
      { question: "Which ERP is best for a small company?", answer: "The one that fits your process, supports Arabic and ZATCA Phase 2, and has someone near you to support it. Ask for a trial using your own items and invoices." },
      { question: "Can we keep our current system?", answer: "Often yes. If it does the job, connecting it to ZATCA or to your other systems can cost less than replacing it." },
    ],
    service: { label: "See our ERP service", slug: "erp-solutions" },
    sources: [{ label: "ZATCA: Wave 25 announcement", href: links.zatca }, { label: "KPMG: Wave 25 threshold and date", href: links.kpmg }, { label: "Transines: Odoo cost by company size, 2026", href: links.transines }, { label: "Fortune Code: ERP prices, 2026", href: links.fortune }],
  },
  {
    slug: "power-bi-saudi-arabia",
    title: "Power BI for Saudi companies: what it costs and where to start",
    shortTitle: "Power BI guide",
    seoTitle: "Power BI in Saudi Arabia: Price and First Dashboard",
    description: "What Power BI does, licence prices in USD and SAR, who needs a paid licence, how it compares with Excel, and how to plan a dashboard people will use.",
    published,
    intro: "Power BI is Microsoft's reporting tool. It connects to Excel files, accounting software, and databases, then shows the results as charts that refresh by themselves. You can build reports for free. Sharing them safely with colleagues normally needs a paid licence of USD 14 per user a month.",
    sections: [
      { heading: "Power BI or Excel?", blocks: [
        p("You do not have to choose. Many companies keep entering data in Excel and use Power BI to read it."),
        table(["Need", "Better choice"],
          ["Quick calculation or a budget draft", "Excel"],
          ["Typing in data", "Excel, or your accounting system"],
          ["The same report every week", "Power BI"],
          ["Combining sales, stock, and accounts", "Power BI"],
          ["Each manager sees only their branch", "Power BI"]),
      ] },
      { heading: "What does it cost?", blocks: [
        table(["Licence", "Price per user, paid yearly", "About, in riyals"],
          ["Free", "USD 0", "SAR 0"],
          ["Pro", "USD 14 a month", "SAR 53 a month"],
          ["Premium Per User", "USD 24 a month", "SAR 90 a month"]),
        p("These are Microsoft's list prices before tax. Riyal figures use the fixed rate of 3.75 and are rounded."),
        p("The point many people miss: with Pro, the person who reads the report needs a licence too, not only the person who builds it. One builder and nine managers means 10 licences, or about USD 140 a month. Very large companies can buy shared capacity instead."),
      ] },
      { heading: "Your first dashboard: answer five questions", blocks: [
        p("A good first dashboard fits on one screen. For a trading or service company, start with these:"),
        list("How much did we sell this month compared with last month?", "Which 10 customers owe us the most, and for how long?", "Which products or services make the best margin?", "What stock has not moved for 90 days?", "How much cash is due in and out in the next 30 days?"),
      ] },
      { heading: "Why dashboards get ignored", blocks: [
        list("Nobody agreed what \"sales\" means: before or after VAT, invoiced or collected.", "The source data has mistakes, so managers stop trusting the charts.", "There are 30 charts on the page and no clear answer.", "It is refreshed by hand, and the person who did it left."),
        p("Fix the first two before you design anything. Agree each definition in writing, then check the dashboard total against your accounts for one closed month."),
      ] },
      { heading: "A simple order of work", blocks: [
        list("Pick one department and its five questions.", "List where each number lives today.", "Build one page and test it against a closed month.", "Show it to the people who will use it, and remove what they do not need.", "Set automatic refresh and decide who may see what."),
      ] },
    ],
    faqs: [
      { question: "Can I learn Power BI for free?", answer: "Yes. Power BI Desktop is free and Microsoft has free lessons. Practise with your own sales sheet, because real data teaches you more than sample files." },
      { question: "Can Power BI show Arabic?", answer: "Yes, Arabic text appears in reports. Test right-to-left layout and fonts early, because some visuals need adjusting." },
      { question: "Does it work with our accounting system?", answer: "Usually. It reads Excel, databases, and many online services. For other systems, an export or an API connection does the job." },
    ],
    service: { label: "See our business intelligence service", slug: "business-intelligence" },
    sources: [{ label: "Microsoft: Power BI pricing", href: links.msPrice }, { label: "Microsoft Learn: licence types", href: links.msLicence }],
  },
];

export const articlesAr: Article[] = [
  {
    slug: "online-store-cost-saudi-arabia",
    title: "كم تكلفة إنشاء متجر إلكتروني في السعودية: سلة أم زد أم متجر خاص؟",
    shortTitle: "تكلفة المتجر الإلكتروني",
    seoTitle: "تكلفة إنشاء متجر إلكتروني في السعودية: سلة أو زد أو خاص",
    description: "مقارنة تكلفة متجر سلة وزد والمتجر الخاص في السعودية: أسعار الباقات ورسوم الدفع ومثال محسوب للسنة الأولى وما تحتاجه قبل الافتتاح.",
    published,
    intro: "يمكنك فتح متجر على سلة أو زد مجاناً، ثم الانتقال إلى باقة مدفوعة تبدأ من 99 ريالاً شهرياً. ويضيف التصميم الاحترافي عادةً بضعة آلاف من الريالات، بينما يبدأ المتجر المبرمج خصيصاً لك من نحو 10,000 ريال. الأنسب لمعظم المتاجر الجديدة أن تبدأ بمنصة جاهزة، ثم تبني متجرها الخاص إذا احتاجت إليه.",
    sections: [
      { heading: "أسعار سلة وزد", blocks: [
        table(["مستوى الباقة", "سلة", "زد"],
          ["المجانية", "0 ريال", "0 ريال"],
          ["المدفوعة الأولى", "99 ريالاً شهرياً أو 990 سنوياً", "99 ريالاً شهرياً"],
          ["المدفوعة الثانية", "299 ريالاً شهرياً أو 2,990 سنوياً", "299 ريالاً شهرياً"],
          ["المتاجر الكبيرة", "السعر عند الطلب", "السعر عند الطلب"]),
        p("راجعنا صفحتي الأسعار في ديسمبر 2026. الأسعار متقاربة جداً، لذلك اختر حسب المزايا: اكتب خمسة أشياء تحتاجها، مثل شركة الشحن أو الدفع بالتقسيط أو تعدد المستودعات، وانظر أي باقة تشملها."),
      ] },
      { heading: "التصميم والبرمجة الخاصة", blocks: [
        p("هذه نطاقات من أدلة منشورة في السعودية خلال 2026، وهي تقديرات وليست عرض سعر منا."),
        table(["الخيار", "تكلفة لمرة واحدة"],
          ["إعداد ذاتي على الباقة المجانية", "0 ريال"],
          ["متجر سلة احترافي", "من 2,500 إلى 6,000 ريال"],
          ["متجر زد احترافي", "من 3,000 إلى 7,000 ريال"],
          ["ووكومرس بقالب جاهز", "من 3,000 إلى 6,000 ريال"],
          ["متجر مبرمج من الصفر", "من 10,000 إلى 50,000 ريال أو أكثر"]),
      ] },
      { heading: "رسوم الدفع: تكلفة تكبر مع المبيعات", blocks: [
        p("على كل عملية دفع بالبطاقة رسوم. تعلن سلة 1% مع ريال واحد لبطاقات مدى، و2.2% مع ريال واحد للبطاقات الائتمانية. فالطلب بقيمة 200 ريال يكلفك 3 ريالات عبر مدى و5.40 ريال عبر البطاقة الائتمانية."),
        p("وتأخذ خدمات التقسيط مثل تابي وتمارا من المتجر نسبة أعلى، غالباً بين 4% و8%. راجع هامش ربحك قبل تفعيلها."),
      ] },
      { heading: "مثال: السنة الأولى لمتجر صغير", blocks: [
        p("متجر يبيع 100 طلب شهرياً بقيمة 200 ريال للطلب، وكلها عبر مدى، على الباقة المدفوعة الأولى في سلة:"),
        table(["البند", "السنة الأولى"],
          ["الباقة السنوية", "990 ريالاً"],
          ["رسوم الدفع: 1,200 طلب × 3 ريالات", "3,600 ريال"],
          ["تصميم احترافي بأقل تقدير", "2,500 ريال"],
          ["الإجمالي قبل المنتجات والشحن والإعلانات", "7,090 ريالاً"]),
        p("لاحظ السطر الثاني: الرسوم أكثر من ثلاثة أضعاف قيمة الباقة. لذلك فالمقارنة بالسعر الشهري وحده تُغفل الرقم الأكبر."),
      ] },
      { heading: "ما تحتاجه قبل الافتتاح", blocks: [
        list("سجل تجاري أو وثيقة عمل حر سارية.", "حساب بنكي مرتبط بالسجل أو الوثيقة.", "رابط متجر يعمل فعلاً، فحساب التواصل الاجتماعي وحده لا يكفي.", "توثيق التجارة الإلكترونية من المركز السعودي للأعمال.", "إظهار اسمك أو اسم المتجر وبيانات التواصل ورقم السجل في الموقع.", "سياسة إرجاع واضحة. وللعميل عموماً حق الفسخ خلال سبعة أيام إذا لم يستخدم المنتج، مع بعض الاستثناءات."),
        p("تختلف شروط الحصول على كل وثيقة حسب الجنسية والإقامة، لذلك تأكد من حالتك مع المركز السعودي للأعمال أولاً. هذه معلومات عامة وليست استشارة قانونية."),
      ] },
      { heading: "متى يستحق المتجر الخاص تكلفته؟", blocks: [
        list("عندما يتغير السعر حسب العميل أو الكمية أو العقد، كما في الجملة.", "عندما يجب أن يطابق المخزون نظام ERP أو الفروع لحظياً.", "عندما تكون خطوات الشراء غير معتادة، مثل المنتجات حسب الطلب أو الحجوزات.", "عندما تصل إلى حدود أعلى باقة جاهزة."),
        p("إذا لم ينطبق عليك أي منها فاستثمر المبلغ في صور جيدة ووصف واضح وتوصيل سريع، فأثرها في المبيعات أكبر من البرمجة الخاصة."),
      ] },
    ],
    faqs: [
      { question: "هل سلة أفضل من زد؟", answer: "لا توجد منصة أفضل للجميع، وأسعار البداية متساوية. افتح متجراً مجانياً على كل منهما، وأضف ثلاثة منتجات حقيقية ونفّذ طلباً تجريبياً، وستعرف خلال يوم أيهما يناسبك." },
      { question: "هل يمكن الانتقال لاحقاً إلى متجر خاص؟", answer: "نعم، يمكن عادةً تصدير المنتجات والعملاء. اشترِ نطاقاً خاصاً بك من اليوم الأول ليبقى عنوانك ونتائج البحث معك عند الانتقال." },
      { question: "هل يكفي البيع عبر إنستغرام أو واتساب؟", answer: "هما مفيدان للوصول إلى العملاء، لكن التوثيق الرسمي يتطلب رابط متجر فعّال. كما يغنيك متجر صغير بدفع إلكتروني عن تأكيد كل تحويل يدوياً." },
    ],
    service: { label: "اطلع على خدمة تطوير المواقع", slug: "web-development" },
    sources: [{ label: "سلة: الباقات والأسعار", href: links.salla }, { label: "زد: الباقات والأسعار", href: links.zid }, { label: "المندوه: دليل تكلفة المتجر 2026", href: links.storeGuide }, { label: "المركز السعودي للأعمال: توثيق التجارة الإلكترونية", href: links.sbc }, { label: "نظام التجارة الإلكترونية (ترجمة إنجليزية)", href: links.ecommerceLaw }],
  },
  {
    slug: "ai-for-business-saudi-arabia",
    title: "كيف تبدأ الشركات الصغيرة في السعودية باستخدام الذكاء الاصطناعي؟",
    shortTitle: "الذكاء الاصطناعي للأعمال",
    seoTitle: "الذكاء الاصطناعي للشركات الصغيرة في السعودية: من أين تبدأ؟",
    description: "دليل مبسط لاستخدام الذكاء الاصطناعي في شركتك: سبع مهام مفيدة، وما لا يجوز مشاركته، وقواعد الخصوصية في السعودية، وخطة بداية في 30 يوماً.",
    published,
    intro: "ابدأ بمهمة واحدة مملة يكررها فريقك كل يوم، مثل الرد على الأسئلة نفسها أو إدخال الفواتير. جرّب الذكاء الاصطناعي عليها شهراً واحداً وقِس الوقت الذي وفرته، ثم فكّر في أدوات أكبر.",
    sections: [
      { heading: "سبع مهام يفيد فيها أولاً", blocks: [
        p("يتميز الذكاء الاصطناعي في القراءة والفرز وكتابة المسودات، ويبقى اعتماد النتيجة على الإنسان."),
        table(["المهمة", "ما يفعله الذكاء الاصطناعي", "ما يبقى على الموظف"],
          ["رسائل العملاء", "كتابة مسودة رد بالعربية والإنجليزية", "مراجعة الأسعار والمواعيد والوعود"],
          ["فواتير الموردين", "قراءة الرقم والتاريخ والضريبة والإجمالي", "الاعتماد قبل التسجيل"],
          ["عروض الأسعار", "إعداد مسودة أولى من ملاحظاتك", "تحديد السعر والشروط"],
          ["الاجتماعات", "كتابة ملخص وقائمة مهام", "تأكيد المسؤول عن كل مهمة"],
          ["السير الذاتية والنماذج", "فرزها حسب معاييرك", "اتخاذ القرار"],
          ["بيانات المبيعات", "التنبيه إلى التغيرات غير المعتادة", "معرفة السبب الحقيقي"],
          ["الأسئلة الداخلية", "إيجاد الإجابة في مستندات الشركة", "تحديث المستندات"]),
      ] },
      { heading: "ما الذي لا تعطيه لأداة ذكاء اصطناعي؟", blocks: [
        p("تعامل مع أداة المحادثة العامة كأنها شخص غريب يجيد الكتابة. لا تلصق فيها:"),
        list("بيانات الهوية أو الإقامة أو الجواز أو الحساب البنكي", "قوائم العملاء بأسمائهم وأرقامهم", "الرواتب وملفات الموظفين", "العقود السرية", "كلمات المرور ومفاتيح الأنظمة"),
        p("إذا كانت المهمة تحتاج إلى هذه البيانات، فاستخدم نسخة مخصصة للأعمال مع اتفاق مكتوب يوضح مكان حفظ البيانات ومن يطلع عليها."),
      ] },
      { heading: "ما القواعد المعمول بها في السعودية؟", blocks: [
        p("لا يوجد في السعودية حتى وقت كتابة المقال نظام مستقل للذكاء الاصطناعي. وقد نشرت الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) إرشادات للذكاء الاصطناعي التوليدي، ويسري نظام حماية البيانات الشخصية كلما تعاملت مع بيانات شخصية، سواء استخدمت الذكاء الاصطناعي أم لا."),
        p("وفي أكتوبر 2026 نشرت سدايا مسودة تعديلات على لائحة حماية البيانات، منها حفظ البيانات الشخصية داخل المملكة. وكانت حينها مسودة، لذلك راجع الوضع الحالي قبل اختيار الأداة. هذا المقال معلومات عامة وليس استشارة قانونية."),
      ] },
      { heading: "خطة من 30 يوماً", blocks: [
        list("الأسبوع الأول: اكتب المهام الأكثر تكراراً والوقت الذي تستغرقه كل مهمة.", "الأسبوع الثاني: اختر مهمة واحدة قليلة المخاطر، وجرّبها على 20 مثالاً حقيقياً بعد حذف البيانات الخاصة.", "الأسبوع الثالث: دع موظفين اثنين يستخدمانها يومياً مع تسجيل كل خطأ.", "الأسبوع الرابع: قارن الوقت الموفَّر بوقت تصحيح الأخطاء، ثم استمر أو غيّر المهمة أو توقف."),
        p("مثال: إذا كان ثلاثة موظفين يقضي كل منهم 40 دقيقة يومياً في إدخال الفواتير، فالمجموع ساعتان يومياً. وتقليلها إلى النصف يوفر نحو 22 ساعة في شهر من 22 يوم عمل. هذا الرقم يوضح لك كم تستحق الأداة أن تدفع فيها."),
      ] },
      { heading: "ثلاثة أخطاء شائعة", blocks: [
        list("شراء روبوت محادثة قبل كتابة الإجابات الصحيحة التي سيقدمها.", "السماح بإرسال الردود إلى العملاء دون مراجعة.", "البدء بعشر أفكار معاً، فلا تُقاس نتيجة أي منها."),
      ] },
    ],
    faqs: [
      { question: "هل أحتاج إلى مبرمج للبدء؟", answer: "ليس لكتابة المسودات أو التلخيص أو الترجمة. تحتاج إلى مساعدة تقنية عند ربط الذكاء الاصطناعي بنظام ERP أو CRM أو الموقع أو واتساب." },
      { question: "هل يعمل جيداً بالعربية؟", answer: "تتعامل الأدوات الرائدة مع الفصحى جيداً، أما اللهجات والأسماء والمصطلحات المتخصصة فتحتاج إلى مراجعة. جرّبها برسائل حقيقية من عملك." },
      { question: "هل سيحل محل الموظفين؟", answer: "في الشركات الصغيرة يزيل غالباً أجزاء من الوظيفة لا الوظيفة كلها، وتبقى المراجعة والقرار والتعامل مع العملاء على الإنسان." },
    ],
    service: { label: "اطلع على خدمة أتمتة إجراءات الأعمال", slug: "business-process-automation" },
    sources: [{ label: "CMS: تنظيم الذكاء الاصطناعي في السعودية", href: links.cms }, { label: "Gowling WLG: تعديلات حماية البيانات المقترحة 2026", href: links.gowling }],
  },
  {
    slug: "erp-cost-saudi-arabia",
    title: "ما هو نظام ERP وكم تكلفته في السعودية؟",
    shortTitle: "تكلفة نظام ERP",
    seoTitle: "تكلفة نظام ERP في السعودية: الأسعار والفوترة الإلكترونية",
    description: "شرح مبسط لنظام ERP للشركات السعودية: ماذا يفعل، وعلامات الحاجة إليه، ونطاقات التكلفة المعلنة بالريال، وموعد الربط مع هيئة الزكاة، والأخطاء الشائعة.",
    published,
    intro: "نظام ERP أو تخطيط موارد المؤسسة هو نظام واحد للمبيعات والمشتريات والمخزون والحسابات والرواتب، فيعمل الجميع على الأرقام نفسها. وتبدأ التقديرات المعلنة للشركات الصغيرة في السعودية من نحو 19,000 إلى 35,000 ريال للإعداد، وتزيد مع عدد المستخدمين والوحدات.",
    sections: [
      { heading: "نظام ERP في مثال واحد", blocks: [
        p("اشترى عميل 10 قطع. بدون ERP يكتب موظف المبيعات الفاتورة، ويحدّث أمين المستودع جدوله، ثم يعيد المحاسب إدخال كل شيء. وإذا نسي أحدهم خطوة اختلفت الأرقام."),
        p("مع ERP تخصم الفاتورة الواحدة الكمية من المخزون، وتسجل الإيراد والضريبة، وتحدّث رصيد العميل في الخطوة نفسها."),
      ] },
      { heading: "خمس علامات تدل على حاجتك إليه", blocks: [
        list("المخزون الفعلي لا يطابق المخزون المسجل.", "إقفال الشهر يستغرق أكثر من أسبوع.", "إدخال البيانات نفسها في مكانين أو ثلاثة.", "لا تعرف أي منتج أو فرع يحقق الربح.", "برنامج الفواتير لديك لا يرتبط بهيئة الزكاة والضريبة والجمارك."),
        p("إذا لم تنطبق عليك أي منها فقد يكفيك برنامج محاسبي جيد الآن. فشراء ERP مبكراً يحوله إلى طابعة فواتير باهظة."),
      ] },
      { heading: "كم التكلفة؟", blocks: [
        p("هذه تقديرات نشرها مزودو أنظمة ERP في السعودية خلال 2026، ومعظمها لنظام Odoo. وهي ليست متوسطات رسمية ولا عرض سعر منا، ويختلف ما تشمله من مزود إلى آخر."),
        table(["الشركة", "التقدير المعلن"],
          ["صغيرة بإعداد جاهز", "من 18,800 إلى 37,500 ريال، إضافة إلى التراخيص السنوية"],
          ["صغيرة، من 1 إلى 10 مستخدمين", "من 35,000 إلى 85,000 ريال في السنة الأولى"],
          ["متوسطة، من 11 إلى 50 مستخدماً", "من 90,000 إلى 300,000 ريال في السنة الأولى"],
          ["كبيرة، أكثر من 50 مستخدماً", "350,000 ريال فأكثر في السنة الأولى"]),
        p("أربعة عوامل تحرك السعر: عدد المستخدمين، وعدد الوحدات، وحجم التخصيص، وحالة بياناتك القديمة."),
      ] },
      { heading: "الفوترة الإلكترونية: موعد يجب أن تعرفه", blocks: [
        p("تتطلب المرحلة الثانية ربط نظام الفواتير بمنصة فاتورة. وتشمل المجموعة الخامسة والعشرون المنشآت التي تجاوزت إيراداتها الخاضعة للضريبة 187,500 ريال في أي من الأعوام 2022 أو 2023 أو 2024 أو 2025، ويجب عليها الربط في موعد أقصاه 1 فبراير 2027."),
        p("اطلب من أي مزود أن يعرض عليك فاتورة فعلية من المرحلة الثانية، لا مجرد شريحة تقول إن النظام يدعمها."),
      ] },
      { heading: "كيف تتجنب فشل المشروع؟", blocks: [
        list("اكتب طريقة عملكم الحالية قبل مشاهدة أي عرض.", "ابدأ بالحسابات والمبيعات والمخزون ثم أضف الباقي.", "نظّف البيانات أولاً: احذف الأصناف المكررة والعملاء القدامى.", "عيّن شخصاً واحداً داخل الشركة مسؤولاً عن المشروع.", "شغّل النظامين القديم والجديد معاً في إقفال شهر واحد وقارن الأرصدة."),
      ] },
    ],
    faqs: [
      { question: "ما الفرق بين ERP والبرنامج المحاسبي؟", answer: "البرنامج المحاسبي يسجل الأموال. أما ERP فيدير أيضاً المخزون والمشتريات والمشاريع والموظفين، ويرسل النتائج إلى الحسابات تلقائياً." },
      { question: "ما أفضل نظام ERP لشركة صغيرة؟", answer: "النظام الذي يناسب إجراءاتك ويدعم العربية والمرحلة الثانية من الفوترة، ويتوفر له دعم قريب منك. اطلب تجربة بأصنافك وفواتيرك." },
      { question: "هل يمكن الاحتفاظ بنظامنا الحالي؟", answer: "غالباً نعم. إذا كان يؤدي الغرض فقد يكون ربطه بمنصة فاتورة أو بأنظمتك الأخرى أقل تكلفة من استبداله." },
    ],
    service: { label: "اطلع على خدمة حلول ERP", slug: "erp-solutions" },
    sources: [{ label: "هيئة الزكاة والضريبة والجمارك: المجموعة 25", href: links.zatca }, { label: "KPMG: شروط المجموعة 25 وموعدها", href: links.kpmg }, { label: "Transines: تكلفة Odoo حسب حجم الشركة 2026", href: links.transines }, { label: "Fortune Code: أسعار ERP لعام 2026", href: links.fortune }],
  },
  {
    slug: "power-bi-saudi-arabia",
    title: "Power BI للشركات السعودية: التكلفة ومن أين تبدأ",
    shortTitle: "دليل Power BI",
    seoTitle: "Power BI في السعودية: السعر وأول لوحة معلومات",
    description: "ما هو Power BI، وأسعار التراخيص بالدولار والريال، ومن يحتاج إلى ترخيص مدفوع، والفرق بينه وبين Excel، وكيف تخطط للوحة يستخدمها الجميع.",
    published,
    intro: "Power BI أداة التقارير من مايكروسوفت. تتصل بملفات Excel والبرامج المحاسبية وقواعد البيانات، وتعرض النتائج في رسوم تتحدث تلقائياً. يمكنك إعداد التقارير مجاناً، أما مشاركتها بأمان مع زملائك فتحتاج عادةً إلى ترخيص بسعر 14 دولاراً للمستخدم شهرياً.",
    sections: [
      { heading: "Power BI أم Excel؟", blocks: [
        p("لست مضطراً إلى الاختيار. تستمر شركات كثيرة في إدخال البيانات في Excel وتستخدم Power BI لقراءتها."),
        table(["الحاجة", "الأنسب"],
          ["حساب سريع أو مسودة ميزانية", "Excel"],
          ["إدخال البيانات", "Excel أو نظامك المحاسبي"],
          ["التقرير نفسه كل أسبوع", "Power BI"],
          ["جمع المبيعات والمخزون والحسابات", "Power BI"],
          ["أن يرى كل مدير فرعه فقط", "Power BI"]),
      ] },
      { heading: "كم التكلفة؟", blocks: [
        table(["الترخيص", "السعر للمستخدم بدفع سنوي", "بالريال تقريباً"],
          ["مجاني", "0 دولار", "0 ريال"],
          ["Pro", "14 دولاراً شهرياً", "53 ريالاً شهرياً"],
          ["Premium Per User", "24 دولاراً شهرياً", "90 ريالاً شهرياً"]),
        p("هذه أسعار مايكروسوفت المعلنة قبل الضريبة، وحُسبت بالريال بسعر الصرف الثابت 3.75 مع التقريب."),
        p("نقطة يغفل عنها كثيرون: في ترخيص Pro يحتاج قارئ التقرير إلى ترخيص أيضاً، لا معدّه فقط. معدّ واحد وتسعة مدراء يعني 10 تراخيص، أي نحو 140 دولاراً شهرياً. ويمكن للشركات الكبيرة جداً شراء سعة مشتركة بدلاً من ذلك."),
      ] },
      { heading: "لوحتك الأولى: أجب عن خمسة أسئلة", blocks: [
        p("اللوحة الأولى الجيدة تظهر في شاشة واحدة. لشركة تجارية أو خدمية ابدأ بهذه الأسئلة:"),
        list("كم بعنا هذا الشهر مقارنة بالشهر الماضي؟", "من أكبر 10 عملاء مدينين لنا، ومنذ متى؟", "أي المنتجات أو الخدمات يحقق أفضل هامش؟", "ما المخزون الذي لم يتحرك منذ 90 يوماً؟", "ما المبالغ المتوقع دخولها وخروجها خلال 30 يوماً؟"),
      ] },
      { heading: "لماذا تُهمل لوحات المعلومات؟", blocks: [
        list("لم يتفق أحد على معنى \"المبيعات\": قبل الضريبة أم بعدها، مفوترة أم محصّلة.", "في البيانات أخطاء، فيفقد المدراء ثقتهم بالرسوم.", "في الصفحة 30 رسماً ولا توجد إجابة واضحة.", "التحديث يدوي، والموظف المسؤول عنه غادر."),
        p("عالج النقطتين الأوليين قبل أي تصميم. اتفقوا على كل تعريف كتابياً، ثم طابقوا إجمالي اللوحة مع الحسابات لشهر مقفل."),
      ] },
      { heading: "ترتيب عملي بسيط", blocks: [
        list("اختر إدارة واحدة وأسئلتها الخمسة.", "حدد أين يوجد كل رقم اليوم.", "ابنِ صفحة واحدة واختبرها على شهر مقفل.", "اعرضها على من سيستخدمها واحذف ما لا يحتاجونه.", "فعّل التحديث التلقائي وحدد صلاحيات الاطلاع."),
      ] },
    ],
    faqs: [
      { question: "هل يمكن تعلم Power BI مجاناً؟", answer: "نعم. برنامج Power BI Desktop مجاني، ولدى مايكروسوفت دروس مجانية. تدرّب على جدول مبيعاتك، فالبيانات الحقيقية تعلّمك أكثر من الملفات الجاهزة." },
      { question: "هل يدعم العربية؟", answer: "نعم، يظهر النص العربي في التقارير. اختبر اتجاه الصفحة والخطوط مبكراً لأن بعض الرسوم تحتاج إلى ضبط." },
      { question: "هل يعمل مع نظامنا المحاسبي؟", answer: "غالباً نعم. يقرأ Excel وقواعد البيانات وخدمات كثيرة عبر الإنترنت، ويمكن ربط الأنظمة الأخرى بالتصدير أو عبر API." },
    ],
    service: { label: "اطلع على خدمة ذكاء الأعمال", slug: "business-intelligence" },
    sources: [{ label: "مايكروسوفت: أسعار Power BI", href: links.msPrice }, { label: "Microsoft Learn: أنواع التراخيص", href: links.msLicence }],
  },
];
