export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "chart"; label: string; suffix: string; items: [string, number][] }
  | { type: "code"; lines: string[] };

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

const chart = (label: string, suffix: string, ...items: [string, number][]): ArticleBlock => ({ type: "chart", label, suffix, items });
const code = (...lines: string[]): ArticleBlock => ({ type: "code", lines });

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
  odooSap: "https://www.iwesabe.com/blog/odoo-vs-sap-best-erp-for-saudi-midmarket-companies",
  erpPrices: "https://maasconsult.co/how-much-erp-cost-saudi-arabia/",
  gastat: "https://www.fortunecode.org/en/guides/saudi-ai-adoption-statistics-2026",
  biPrices: "https://skopx.com/resources/bi-pricing-comparison",
  biBuild: "https://okundata.com/blog/business-intelligence-cost",
  bateel: "https://bateeltech.sa/blog/ecommerce-store-cost-saudi/",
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
      { heading: "The full first year, with nothing hidden", blocks: [
        p("SAR 7,090 is not the cost of running a shop. Add delivery at an assumed SAR 25 an order and SAR 2,000 a month for adverts, both within ranges published in Saudi Arabia, and the same shop looks like this:"),
        chart("First-year cost for 1,200 orders, in SAR", "SAR", ["Delivery", 30000], ["Adverts", 24000], ["Payment fees", 3600], ["Design", 2500], ["Platform plan", 990]),
        p("The total is SAR 61,090. The platform is less than 2% of it. People spend weeks choosing between Salla and Zid, then accept the first delivery price they are given. Do it the other way round."),
      ] },
      { heading: "Will you make a profit? One order tells you", blocks: [
        table(["One order of SAR 200", "SAR"],
          ["Product cost, assumed at half the price", "-100"],
          ["Delivery", "-25"],
          ["Adverts per order", "-20"],
          ["mada fee", "-3"],
          ["Design and platform, shared over 1,200 orders", "-2.91"],
          ["Left before salaries, rent, and returns", "49.09"]),
        p("Now try your own numbers. If the product costs SAR 150 instead of 100, this order loses almost SAR 1. That is why low-margin shops need a minimum order for free delivery."),
      ] },
      { heading: "Four routes compared", blocks: [
        table(["Route", "Time to open", "You control", "Best for"],
          ["Salla or Zid, set up yourself", "Days", "Products and content", "Testing an idea"],
          ["Salla or Zid, professional setup", "1 to 3 weeks", "Look and content", "Small and medium shops"],
          ["WooCommerce", "4 to 10 weeks", "Almost everything, including upkeep", "Shops with someone technical"],
          ["Custom store", "3 to 6 months", "Everything", "Special prices, steps, or systems"]),
        p("Estimates for custom stores vary widely. One guide starts at SAR 10,000 and another at SAR 40,000. The gap is mostly about integrations and testing, so ask exactly which systems will be connected."),
      ] },
      { heading: "What you need before you open", blocks: [
        list("A valid commercial registration or freelance document.", "A bank account linked to that registration or document.", "A working store address. A social media page alone does not count.", "E-commerce authentication from the Saudi Business Center.", "Your name or store name, contact details, and registration number shown on the site.", "A clear return policy. In general a customer can cancel within seven days if the product is unused, with some exceptions."),
        p("Rules on who may hold each document differ by nationality and residency, so confirm your own case with the Saudi Business Center first. This is general information, not legal advice."),
      ] },
      { heading: "A two-week opening plan", blocks: [
        table(["Days", "Do this"],
          ["1 to 2", "Choose 10 products only. Write the price, cost, and weight of each."],
          ["3 to 4", "Open the store, buy your domain, and connect the bank account."],
          ["5 to 7", "Take photos in daylight: front, back, size in hand, and in use."],
          ["8 to 9", "Write descriptions that answer the three questions buyers ask most."],
          ["10", "Get prices from three delivery companies for your real weights."],
          ["11", "Publish delivery times, returns, and contact details."],
          ["12", "Place three test orders: mada, credit card, and a return."],
          ["13 to 14", "Sell to 10 people you know and fix what confused them."]),
        p("Start adverts only after day 14. Paying to bring visitors to a store with a broken checkout is the fastest way to lose money."),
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
    sources: [{ label: "Bateel Tech: delivery, advert, and build estimates, 2026", href: links.bateel }, { label: "Salla: plans and prices", href: links.salla }, { label: "Zid: plans and prices", href: links.zid }, { label: "Elmandouh: store cost guide, 2026", href: links.storeGuide }, { label: "Saudi Business Center: e-commerce authentication", href: links.sbc }, { label: "E-Commerce Law (English translation)", href: links.ecommerceLaw }],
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
      { heading: "How many Saudi companies already use AI?", blocks: [
        chart("Share of businesses in Saudi Arabia using AI (GASTAT)", "%", ["2024", 27.6], ["2025", 33.1]),
        p("About one business in three used AI in 2025, so two out of three had not started. You are not late. But a competitor who answers customers in five minutes is already easier to buy from than one who answers tomorrow."),
      ] },
      { heading: "Three levels of AI, from easy to hard", blocks: [
        table(["Level", "Example", "Effort", "Start here if"],
          ["1. A chat assistant", "Staff paste in a question and get a draft", "Hours", "You have never used AI at work"],
          ["2. AI inside software you own", "Suggestions in your email, CRM, or accounting tool", "Days", "Your data is already in one good system"],
          ["3. AI connected to your systems", "Reads invoices and creates the entry in your ERP", "Weeks", "One task takes many hours and level 1 worked"]),
        p("It is tempting to begin at level 3. Level 1 costs little and shows you whether the task suits AI at all."),
      ] },
      { heading: "Worked example: supplier invoices", blocks: [
        p("Suppose a company receives 300 supplier invoices a month and each takes 4 minutes to type. That is 20 hours of typing. Here is a safe way to use AI on it:"),
        list("The invoice arrives in one shared mailbox.", "AI reads the supplier, VAT number, invoice number, date, net amount, VAT, and total.", "A simple rule checks the maths: net plus 15% VAT must equal the total.", "A second rule looks for the same invoice number from the same supplier, to stop double payment.", "The accountant sees only the invoices that fail a check, and approves the rest in a batch.", "The entry is posted with the original invoice attached."),
        p("If checking takes 1 minute instead of 4, the time falls from 20 hours to 5. At an assumed cost of SAR 30 an hour, that saves SAR 450 a month. So a tool that costs SAR 1,000 a month is a bad deal here, and one at SAR 150 is a good one. Do this sum before every purchase."),
      ] },
      { heading: "An instruction you can copy", blocks: [
        p("Vague questions get vague answers. Tell the tool who it is, what it knows, and what it must not do:"),
        code("You answer customers of a spare parts shop in Riyadh.", "Reply in the customer's language, in under 60 words.", "Use only the facts below. If the answer is not there, say:", "\"I will check and reply today.\"", "Never promise a price, discount, or delivery date.", "Facts: open Saturday to Thursday, 9 am to 9 pm. Returns within 7 days with the invoice.", "Customer message: [paste here]"),
        p("The line that says what to do when the answer is missing is the most important one. Without it, the tool may invent an answer."),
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
      { heading: "How to know if it worked", blocks: [
        table(["Measure", "Before", "After 30 days", "Good result"],
          ["Minutes per task", "Time 10 real cases", "Time 10 again", "At least 40% less"],
          ["Errors per 100", "Count them", "Count again", "Same or fewer"],
          ["Customer reply time", "Average for one week", "Average for one week", "Clearly shorter"],
          ["Staff opinion", "-", "Would you go back?", "Most say no"]),
        p("If time falls but errors rise, you have only moved the work to the person who fixes mistakes."),
      ] },
      { heading: "A one-page AI policy for your team", blocks: [
        list("Use only the tools on the company list.", "Never enter personal, bank, salary, or contract data.", "A named person checks everything that leaves the company.", "Check every number, name, and date against the source.", "Tell your manager about a mistake the same day. Nobody is punished for reporting it.", "Review the list of tools every three months."),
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
    sources: [{ label: "GASTAT survey figures, reported by Fortune Code, 2026", href: links.gastat }, { label: "CMS: AI regulation in Saudi Arabia", href: links.cms }, { label: "Gowling WLG: proposed data protection changes, 2026", href: links.gowling }],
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
      { heading: "Where the money really goes: a three-year example", blocks: [
        p("Most people compare licence prices. Look at what happens over three years for a trading company with 10 users. We assumed SAR 60,000 for setup, SAR 51 per user a month for licences, and yearly support at 20% of setup from the second year."),
        chart("Three-year cost for 10 users, in SAR", "SAR", ["Setup and training", 60000], ["Support, years 2 and 3", 24000], ["Licences, 3 years", 18360]),
        p("The total is SAR 102,360. Licences are the smallest part, at about 18%. Negotiating a discount on licences saves little. A clear scope and clean data save much more, because they reduce setup."),
      ] },
      { heading: "Zoho, Odoo, or SAP Business One?", blocks: [
        table(["", "Zoho Books", "Odoo", "SAP Business One"],
          ["What it is", "Accounting with basic stock", "Full ERP in modules", "Full ERP for larger operations"],
          ["Published price", "From SAR 60 a month per company", "About SAR 34 to 51 per user a month, plus setup", "About SAR 400 to 800 per user a month, plus setup"],
          ["Estimated setup, 50 users", "Not aimed at this size", "SAR 280,000 to 450,000", "SAR 550,000 to 1.2 million"],
          ["Time to go live", "Days to weeks", "8 to 12 weeks for a small company", "24 to 40 weeks"],
          ["ZATCA Phase 2", "From the Standard plan", "Built-in Saudi module", "Usually an add-on"],
          ["Good fit", "Services and small trading", "Trading, projects, light manufacturing", "Several companies, strict controls"]),
        p("Read the Odoo and SAP setup figures with care. They come from an Odoo partner, so they may favour Odoo. Ask at least one provider of each system to price the same written scope."),
      ] },
      { heading: "Why one quote says 35,000 and another 450,000", blocks: [
        p("Both can be honest. They are pricing different work. Before you compare totals, check whether each quote includes:"),
        list("Moving old data, and how many years of it", "Training hours, and for how many people", "ZATCA connection and testing", "Custom reports and Arabic print layouts", "Support after launch, with a response time", "Changes requested during the project, and their hourly rate", "VAT"),
        p("A low quote that leaves out four of these is not a low price. It is the first payment."),
      ] },
      { heading: "ZATCA: the date to know", blocks: [
        p("Phase 2 of e-invoicing requires your invoicing system to connect to ZATCA's Fatoora platform. Wave 25 covers businesses with VAT-taxable revenue above SAR 187,500 in 2022, 2023, 2024, or 2025. They must connect by 1 February 2027."),
        p("Ask any ERP provider to show you a live Phase 2 invoice, not only a slide that says it is supported."),
      ] },
      { heading: "A realistic 12-week plan", blocks: [
        table(["Weeks", "Work", "You have finished when"],
          ["1 to 2", "Write down current steps and problems", "Every department has signed one page"],
          ["3 to 5", "Set up accounts, tax, items, and users", "A test invoice posts to the right accounts"],
          ["6 to 7", "Clean and load data", "Stock and customer balances match the old system"],
          ["8 to 9", "Test real cases and ZATCA", "20 real transactions pass without help"],
          ["10", "Train each team on its own tasks", "Staff can work without the trainer"],
          ["11 to 12", "Run old and new together, then switch", "Month-end totals agree"]),
      ] },
      { heading: "What to ask for in the demo", blocks: [
        p("Do not let the seller choose the examples. Send these cases two days before and ask to see them live:"),
        list("A sale of 10 items where only 6 are in stock.", "A customer return with VAT, including the credit note.", "A supplier invoice that does not match the purchase order.", "One item sold in boxes but counted in pieces.", "A discount above the salesperson's limit that needs approval.", "Closing a month, then trying to change an invoice inside it.", "Profit for one branch, one product, and one salesperson."),
        p("The seventh is the real test. If the answer is \"we can build that report later\", add its cost to the quote."),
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
    sources: [{ label: "iWesabe: Odoo and SAP estimates (Odoo partner)", href: links.odooSap }, { label: "MAAS Consult: ERP licence prices, 2026", href: links.erpPrices }, { label: "ZATCA: Wave 25 announcement", href: links.zatca }, { label: "KPMG: Wave 25 threshold and date", href: links.kpmg }, { label: "Transines: Odoo cost by company size, 2026", href: links.transines }, { label: "Fortune Code: ERP prices, 2026", href: links.fortune }],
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
      { heading: "Power BI, Tableau, or Looker Studio?", blocks: [
        chart("Monthly licence cost: 1 report builder and 9 readers, in USD", "USD", ["Tableau Standard", 210], ["Power BI Pro", 140], ["Looker Studio Pro, 1 project", 90], ["Looker Studio, standard", 0]),
        table(["Tool", "Strong at", "Weak at"],
          ["Power BI", "Excel and Microsoft 365 users, business rules, row-by-row access", "The desktop program runs on Windows only"],
          ["Tableau", "Detailed visual analysis", "Price for report builders: USD 75 a month"],
          ["Looker Studio", "Google data, marketing reports, free sharing", "Complex business rules and large models"]),
        p("If your company already uses Excel and Outlook, Power BI is usually the natural choice. If you only want website and advert figures, free Looker Studio may be all you need."),
      ] },
      { heading: "What does it cost to have one built?", blocks: [
        p("One international guide puts a dashboard with one or two data sources at USD 3,000 to 8,000, or about SAR 11,000 to 30,000, in two to four weeks. That is a guide figure, not our quotation. Three things push it up: messy data, more sources, and definitions nobody has agreed."),
        p("You can lower it yourself. Bring one clean export from each system and a written list of the numbers you want, and you remove the slowest part of the job."),
      ] },
      { heading: "Your first dashboard: answer five questions", blocks: [
        p("A good first dashboard fits on one screen. For a trading or service company, start with these:"),
        list("How much did we sell this month compared with last month?", "Which 10 customers owe us the most, and for how long?", "Which products or services make the best margin?", "What stock has not moved for 90 days?", "How much cash is due in and out in the next 30 days?"),
      ] },
      { heading: "Four formulas that do most of the work", blocks: [
        p("Power BI formulas are called measures. These four cover a basic sales and collections page. Change the table and column names to match yours, and add a proper date table first."),
        code("Net Sales = SUM ( Invoices[AmountBeforeVAT] )", "Last Month = CALCULATE ( [Net Sales], DATEADD ( 'Date'[Date], -1, MONTH ) )", "Margin % = DIVIDE ( [Net Sales] - SUM ( Invoices[Cost] ), [Net Sales] )", "Overdue = CALCULATE ( SUM ( Invoices[Balance] ), Invoices[DueDate] < TODAY () )"),
        p("Notice that sales use the amount before VAT. Using the total instead makes sales look 15% higher than they are. It is one of the easiest mistakes to make in a Saudi sales report."),
      ] },
      { heading: "The check that earns trust", blocks: [
        p("Before you show the dashboard to anyone, match it to one closed month in your accounts:"),
        table(["Line", "Example, SAR"],
          ["Sales shown on the dashboard", "1,150,000"],
          ["Sales in the accounts", "1,000,000"],
          ["Difference", "150,000"],
          ["Reason", "The dashboard included 15% VAT"]),
        p("Other usual reasons are returns not deducted, cancelled invoices still counted, and invoices dated in one month but posted in another. Write the reason down and fix it at the source. A manager who finds one wrong number will not open the page again."),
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
    sources: [{ label: "Skopx: BI list prices compared, 2026", href: links.biPrices }, { label: "Okun Data: dashboard build cost, 2026", href: links.biBuild }, { label: "Microsoft: Power BI pricing", href: links.msPrice }, { label: "Microsoft Learn: licence types", href: links.msLicence }],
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
      { heading: "السنة الأولى كاملة دون إخفاء شيء", blocks: [
        p("مبلغ 7,090 ريالاً ليس تكلفة تشغيل المتجر. أضف التوصيل بافتراض 25 ريالاً للطلب، و2,000 ريال شهرياً للإعلانات، وكلاهما ضمن نطاقات منشورة في السعودية، فيصبح المتجر نفسه هكذا:"),
        chart("تكلفة السنة الأولى لعدد 1,200 طلب بالريال", "ريال", ["التوصيل", 30000], ["الإعلانات", 24000], ["رسوم الدفع", 3600], ["التصميم", 2500], ["باقة المنصة", 990]),
        p("الإجمالي 61,090 ريالاً، وحصة المنصة أقل من 2%. يقضي كثيرون أسابيع في الاختيار بين سلة وزد ثم يقبلون أول سعر توصيل يُعرض عليهم. افعل العكس."),
      ] },
      { heading: "هل ستربح؟ طلب واحد يجيبك", blocks: [
        table(["طلب واحد بقيمة 200 ريال", "ريال"],
          ["تكلفة المنتج بافتراض نصف السعر", "100-"],
          ["التوصيل", "25-"],
          ["الإعلانات لكل طلب", "20-"],
          ["رسوم مدى", "3-"],
          ["التصميم والمنصة موزعة على 1,200 طلب", "2.91-"],
          ["المتبقي قبل الرواتب والإيجار والمرتجعات", "49.09"]),
        p("جرّب أرقامك الآن. إذا كانت تكلفة المنتج 150 ريالاً بدلاً من 100 فإن هذا الطلب يخسر نحو ريال واحد. لهذا تحتاج المتاجر قليلة الهامش إلى حد أدنى للطلب مقابل التوصيل المجاني."),
      ] },
      { heading: "مقارنة بين أربع طرق", blocks: [
        table(["الطريقة", "مدة الافتتاح", "ما تتحكم به", "الأنسب"],
          ["سلة أو زد بإعداد ذاتي", "أيام", "المنتجات والمحتوى", "اختبار فكرة"],
          ["سلة أو زد بإعداد احترافي", "من أسبوع إلى 3", "الشكل والمحتوى", "المتاجر الصغيرة والمتوسطة"],
          ["ووكومرس", "من 4 إلى 10 أسابيع", "كل شيء تقريباً ومعه الصيانة", "متجر لديه شخص تقني"],
          ["متجر خاص", "من 3 إلى 6 أشهر", "كل شيء", "أسعار أو خطوات أو أنظمة خاصة"]),
        p("تتفاوت تقديرات المتجر الخاص كثيراً، فأحد الأدلة يبدأ من 10,000 ريال وآخر من 40,000. ومعظم الفرق في التكاملات والاختبار، لذلك اسأل بالتحديد عن الأنظمة التي ستُربط."),
      ] },
      { heading: "ما تحتاجه قبل الافتتاح", blocks: [
        list("سجل تجاري أو وثيقة عمل حر سارية.", "حساب بنكي مرتبط بالسجل أو الوثيقة.", "رابط متجر يعمل فعلاً، فحساب التواصل الاجتماعي وحده لا يكفي.", "توثيق التجارة الإلكترونية من المركز السعودي للأعمال.", "إظهار اسمك أو اسم المتجر وبيانات التواصل ورقم السجل في الموقع.", "سياسة إرجاع واضحة. وللعميل عموماً حق الفسخ خلال سبعة أيام إذا لم يستخدم المنتج، مع بعض الاستثناءات."),
        p("تختلف شروط الحصول على كل وثيقة حسب الجنسية والإقامة، لذلك تأكد من حالتك مع المركز السعودي للأعمال أولاً. هذه معلومات عامة وليست استشارة قانونية."),
      ] },
      { heading: "خطة افتتاح في أسبوعين", blocks: [
        table(["الأيام", "العمل"],
          ["1 إلى 2", "اختر 10 منتجات فقط، واكتب سعر كل منها وتكلفته ووزنه."],
          ["3 إلى 4", "افتح المتجر واشترِ النطاق واربط الحساب البنكي."],
          ["5 إلى 7", "صوّر في ضوء النهار: الأمام والخلف والحجم في اليد وأثناء الاستخدام."],
          ["8 إلى 9", "اكتب وصفاً يجيب عن أكثر ثلاثة أسئلة يطرحها المشترون."],
          ["10", "اطلب أسعار ثلاث شركات توصيل لأوزانك الفعلية."],
          ["11", "انشر مدة التوصيل وسياسة الإرجاع وبيانات التواصل."],
          ["12", "نفّذ ثلاثة طلبات تجريبية: مدى، وبطاقة ائتمانية، ومرتجع."],
          ["13 إلى 14", "بِع لعشرة أشخاص تعرفهم وأصلح ما أربكهم."]),
        p("لا تبدأ الإعلانات قبل اليوم 14. الدفع لجلب زوار إلى متجر فيه خلل عند الدفع هو أسرع طريق للخسارة."),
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
    sources: [{ label: "بتيل تك: تقديرات التوصيل والإعلان والبناء 2026", href: links.bateel }, { label: "سلة: الباقات والأسعار", href: links.salla }, { label: "زد: الباقات والأسعار", href: links.zid }, { label: "المندوه: دليل تكلفة المتجر 2026", href: links.storeGuide }, { label: "المركز السعودي للأعمال: توثيق التجارة الإلكترونية", href: links.sbc }, { label: "نظام التجارة الإلكترونية (ترجمة إنجليزية)", href: links.ecommerceLaw }],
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
      { heading: "كم شركة سعودية تستخدمه اليوم؟", blocks: [
        chart("نسبة المنشآت المستخدمة للذكاء الاصطناعي في السعودية (الهيئة العامة للإحصاء)", "%", ["2024", 27.6], ["2025", 33.1]),
        p("استخدمته منشأة من كل ثلاث تقريباً في 2025، أي أن اثنتين من كل ثلاث لم تبدأ بعد. لست متأخراً، لكن المنافس الذي يرد على العميل خلال خمس دقائق أسهل في التعامل ممن يرد غداً."),
      ] },
      { heading: "ثلاثة مستويات من الأسهل إلى الأصعب", blocks: [
        table(["المستوى", "مثال", "الجهد", "ابدأ به إذا"],
          ["1. مساعد محادثة", "يلصق الموظف سؤالاً ويحصل على مسودة", "ساعات", "لم تستخدم الذكاء الاصطناعي في العمل من قبل"],
          ["2. ذكاء اصطناعي داخل برامجك", "اقتراحات في البريد أو CRM أو المحاسبة", "أيام", "كانت بياناتك في نظام واحد جيد"],
          ["3. ذكاء اصطناعي مرتبط بأنظمتك", "يقرأ الفاتورة وينشئ القيد في ERP", "أسابيع", "كانت المهمة تستهلك ساعات كثيرة ونجح المستوى الأول"]),
        p("قد يغريك البدء من المستوى الثالث، لكن المستوى الأول قليل التكلفة ويوضح لك إن كانت المهمة مناسبة أصلاً."),
      ] },
      { heading: "مثال عملي: فواتير الموردين", blocks: [
        p("لنفترض أن شركة تستقبل 300 فاتورة شهرياً ويستغرق إدخال كل منها 4 دقائق، أي 20 ساعة. هذه طريقة آمنة لاستخدام الذكاء الاصطناعي:"),
        list("تصل الفاتورة إلى بريد مشترك واحد.", "يقرأ الذكاء الاصطناعي المورد والرقم الضريبي ورقم الفاتورة والتاريخ والصافي والضريبة والإجمالي.", "تتحقق قاعدة بسيطة من الحساب: الصافي مع ضريبة 15% يساوي الإجمالي.", "تبحث قاعدة ثانية عن رقم الفاتورة نفسه من المورد نفسه لمنع الدفع مرتين.", "يراجع المحاسب الفواتير التي لم تجتز الفحص فقط، ويعتمد الباقي دفعة واحدة.", "يُرحَّل القيد مع إرفاق الفاتورة الأصلية."),
        p("إذا استغرقت المراجعة دقيقة بدلاً من 4 انخفض الوقت من 20 ساعة إلى 5. وبافتراض أن تكلفة الساعة 30 ريالاً فالتوفير 450 ريالاً شهرياً. إذن أداة بسعر 1,000 ريال شهرياً صفقة خاسرة هنا، وأداة بسعر 150 ريالاً صفقة جيدة. احسبها قبل كل شراء."),
      ] },
      { heading: "تعليمات جاهزة للنسخ", blocks: [
        p("السؤال العام يعطي إجابة عامة. أخبر الأداة من هي، وماذا تعرف، وما الممنوع عليها:"),
        code("أنت ترد على عملاء محل قطع غيار في الرياض.", "اكتب بلغة العميل وبأقل من 60 كلمة.", "استخدم المعلومات أدناه فقط. إذا لم تجد الإجابة فاكتب:", "\"سأتحقق وأرد عليك اليوم.\"", "لا تعد بسعر أو خصم أو موعد توصيل.", "المعلومات: الدوام من السبت إلى الخميس، 9 صباحاً إلى 9 مساءً. الإرجاع خلال 7 أيام مع الفاتورة.", "رسالة العميل: [الصقها هنا]"),
        p("أهم سطر هو الذي يحدد ما تفعله الأداة عند غياب الإجابة، فبدونه قد تختلق إجابة."),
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
      { heading: "كيف تعرف أنه نجح؟", blocks: [
        table(["المقياس", "قبل", "بعد 30 يوماً", "النتيجة الجيدة"],
          ["دقائق كل مهمة", "قِس 10 حالات حقيقية", "قِس 10 مرة أخرى", "أقل بنسبة 40% على الأقل"],
          ["الأخطاء في كل 100", "عدّها", "عدّها مجدداً", "مساوية أو أقل"],
          ["مدة الرد على العميل", "متوسط أسبوع", "متوسط أسبوع", "أقصر بوضوح"],
          ["رأي الموظفين", "-", "هل تعود إلى الطريقة القديمة؟", "الأغلبية تقول لا"]),
        p("إذا انخفض الوقت وزادت الأخطاء فقد نقلت العمل فقط إلى من يصححها."),
      ] },
      { heading: "سياسة من صفحة واحدة لفريقك", blocks: [
        list("استخدم الأدوات المعتمدة في قائمة الشركة فقط.", "لا تُدخل بيانات شخصية أو بنكية أو رواتب أو عقوداً.", "يراجع شخص محدد كل ما يخرج من الشركة.", "طابق كل رقم واسم وتاريخ مع المصدر.", "أبلغ مديرك عن الخطأ في اليوم نفسه، ولا يُعاقَب من يبلّغ.", "راجعوا قائمة الأدوات كل ثلاثة أشهر."),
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
    sources: [{ label: "أرقام مسح الهيئة العامة للإحصاء كما نقلتها Fortune Code لعام 2026", href: links.gastat }, { label: "CMS: تنظيم الذكاء الاصطناعي في السعودية", href: links.cms }, { label: "Gowling WLG: تعديلات حماية البيانات المقترحة 2026", href: links.gowling }],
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
      { heading: "أين يذهب المال فعلاً؟ مثال لثلاث سنوات", blocks: [
        p("يقارن معظم الناس أسعار التراخيص. انظر ما يحدث خلال ثلاث سنوات لشركة تجارية فيها 10 مستخدمين. افترضنا 60,000 ريال للإعداد، و51 ريالاً شهرياً لترخيص كل مستخدم، ودعماً سنوياً بنسبة 20% من الإعداد ابتداءً من السنة الثانية."),
        chart("تكلفة ثلاث سنوات لعشرة مستخدمين بالريال", "ريال", ["الإعداد والتدريب", 60000], ["الدعم للسنتين 2 و3", 24000], ["التراخيص لثلاث سنوات", 18360]),
        p("الإجمالي 102,360 ريالاً، والتراخيص هي الجزء الأصغر بنحو 18%. لذلك لا يوفر التفاوض على التراخيص الكثير، بينما يوفر النطاق الواضح والبيانات النظيفة أكثر لأنهما يقللان تكلفة الإعداد."),
      ] },
      { heading: "زوهو أم أودو أم SAP Business One؟", blocks: [
        table(["", "Zoho Books", "Odoo", "SAP Business One"],
          ["ما هو", "محاسبة مع مخزون أساسي", "نظام ERP كامل بوحدات", "نظام ERP كامل للعمليات الأكبر"],
          ["السعر المعلن", "من 60 ريالاً شهرياً للشركة", "نحو 34 إلى 51 ريالاً للمستخدم شهرياً مع الإعداد", "نحو 400 إلى 800 ريال للمستخدم شهرياً مع الإعداد"],
          ["تقدير الإعداد لخمسين مستخدماً", "غير موجه لهذا الحجم", "من 280,000 إلى 450,000 ريال", "من 550,000 إلى 1.2 مليون ريال"],
          ["مدة التشغيل", "أيام إلى أسابيع", "من 8 إلى 12 أسبوعاً لشركة صغيرة", "من 24 إلى 40 أسبوعاً"],
          ["المرحلة الثانية للفوترة", "من الباقة القياسية", "وحدة سعودية مدمجة", "إضافة منفصلة غالباً"],
          ["الأنسب", "الخدمات والتجارة الصغيرة", "التجارة والمشاريع والتصنيع الخفيف", "شركات متعددة وضوابط صارمة"]),
        p("اقرأ تقديرات إعداد Odoo وSAP بحذر، فمصدرها شريك لنظام Odoo وقد تميل لصالحه. اطلب من مزود واحد على الأقل لكل نظام تسعير النطاق المكتوب نفسه."),
      ] },
      { heading: "لماذا يقول عرض 35,000 وآخر 450,000؟", blocks: [
        p("قد يكون كلاهما صادقاً، لكنهما يسعّران عملاً مختلفاً. قبل مقارنة الإجمالي تأكد مما يشمله كل عرض:"),
        list("نقل البيانات القديمة وعدد سنواتها", "ساعات التدريب وعدد المتدربين", "الربط مع منصة فاتورة واختباره", "التقارير الخاصة ونماذج الطباعة العربية", "الدعم بعد الإطلاق مع مدة استجابة محددة", "التعديلات أثناء المشروع وسعر ساعتها", "ضريبة القيمة المضافة"),
        p("العرض المنخفض الذي يستثني أربعة من هذه البنود ليس سعراً منخفضاً، بل هو الدفعة الأولى."),
      ] },
      { heading: "الفوترة الإلكترونية: موعد يجب أن تعرفه", blocks: [
        p("تتطلب المرحلة الثانية ربط نظام الفواتير بمنصة فاتورة. وتشمل المجموعة الخامسة والعشرون المنشآت التي تجاوزت إيراداتها الخاضعة للضريبة 187,500 ريال في أي من الأعوام 2022 أو 2023 أو 2024 أو 2025، ويجب عليها الربط في موعد أقصاه 1 فبراير 2027."),
        p("اطلب من أي مزود أن يعرض عليك فاتورة فعلية من المرحلة الثانية، لا مجرد شريحة تقول إن النظام يدعمها."),
      ] },
      { heading: "خطة واقعية من 12 أسبوعاً", blocks: [
        table(["الأسابيع", "العمل", "ينتهي عندما"],
          ["1 إلى 2", "كتابة الخطوات والمشكلات الحالية", "توقع كل إدارة على صفحة واحدة"],
          ["3 إلى 5", "إعداد الحسابات والضريبة والأصناف والمستخدمين", "تُرحَّل فاتورة تجريبية إلى الحسابات الصحيحة"],
          ["6 إلى 7", "تنظيف البيانات وتحميلها", "تتطابق أرصدة المخزون والعملاء مع النظام القديم"],
          ["8 إلى 9", "اختبار حالات حقيقية والربط مع فاتورة", "تمر 20 عملية حقيقية دون مساعدة"],
          ["10", "تدريب كل فريق على مهامه", "يعمل الموظفون دون المدرب"],
          ["11 إلى 12", "تشغيل النظامين معاً ثم الانتقال", "تتطابق أرصدة إقفال الشهر"]),
      ] },
      { heading: "ما الذي تطلبه في العرض التجريبي؟", blocks: [
        p("لا تترك البائع يختار الأمثلة. أرسل هذه الحالات قبل يومين واطلب مشاهدتها مباشرة:"),
        list("بيع 10 قطع والمتوفر 6 فقط.", "مرتجع عميل مع الضريبة والإشعار الدائن.", "فاتورة مورد لا تطابق أمر الشراء.", "صنف يباع بالكرتون ويُجرد بالحبة.", "خصم يتجاوز صلاحية البائع ويحتاج إلى موافقة.", "إقفال شهر ثم محاولة تعديل فاتورة فيه.", "ربح فرع واحد ومنتج واحد وبائع واحد."),
        p("السابعة هي الاختبار الحقيقي. إذا كان الجواب \"يمكننا إعداد هذا التقرير لاحقاً\" فأضف تكلفته إلى العرض."),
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
    sources: [{ label: "iWesabe: تقديرات Odoo وSAP (شريك Odoo)", href: links.odooSap }, { label: "MAAS Consult: أسعار تراخيص ERP لعام 2026", href: links.erpPrices }, { label: "هيئة الزكاة والضريبة والجمارك: المجموعة 25", href: links.zatca }, { label: "KPMG: شروط المجموعة 25 وموعدها", href: links.kpmg }, { label: "Transines: تكلفة Odoo حسب حجم الشركة 2026", href: links.transines }, { label: "Fortune Code: أسعار ERP لعام 2026", href: links.fortune }],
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
      { heading: "Power BI أم Tableau أم Looker Studio؟", blocks: [
        chart("تكلفة التراخيص شهرياً: معدّ تقارير واحد و9 قراء، بالدولار", "دولار", ["Tableau Standard", 210], ["Power BI Pro", 140], ["Looker Studio Pro لمشروع واحد", 90], ["Looker Studio المجاني", 0]),
        table(["الأداة", "نقاط القوة", "نقاط الضعف"],
          ["Power BI", "مستخدمو Excel ومايكروسوفت 365 وقواعد العمل وصلاحيات الصفوف", "برنامج سطح المكتب يعمل على ويندوز فقط"],
          ["Tableau", "التحليل البصري التفصيلي", "سعر معدّ التقارير: 75 دولاراً شهرياً"],
          ["Looker Studio", "بيانات جوجل وتقارير التسويق والمشاركة المجانية", "قواعد العمل المعقدة والنماذج الكبيرة"]),
        p("إذا كانت شركتك تستخدم Excel وOutlook فغالباً Power BI هو الخيار الطبيعي. وإذا أردت أرقام الموقع والإعلانات فقط فقد يكفيك Looker Studio المجاني."),
      ] },
      { heading: "كم تكلفة بناء لوحة لك؟", blocks: [
        p("يقدّر دليل دولي لوحة بمصدر بيانات أو مصدرين بين 3,000 و8,000 دولار، أي نحو 11,000 إلى 30,000 ريال، خلال أسبوعين إلى أربعة. وهذا رقم استرشادي وليس عرض سعر منا. وترفعه ثلاثة أمور: بيانات غير مرتبة، ومصادر أكثر، وتعريفات لم يُتفق عليها."),
        p("يمكنك خفضه بنفسك: أحضر ملفاً نظيفاً من كل نظام وقائمة مكتوبة بالأرقام المطلوبة، فتختصر أبطأ جزء من العمل."),
      ] },
      { heading: "لوحتك الأولى: أجب عن خمسة أسئلة", blocks: [
        p("اللوحة الأولى الجيدة تظهر في شاشة واحدة. لشركة تجارية أو خدمية ابدأ بهذه الأسئلة:"),
        list("كم بعنا هذا الشهر مقارنة بالشهر الماضي؟", "من أكبر 10 عملاء مدينين لنا، ومنذ متى؟", "أي المنتجات أو الخدمات يحقق أفضل هامش؟", "ما المخزون الذي لم يتحرك منذ 90 يوماً؟", "ما المبالغ المتوقع دخولها وخروجها خلال 30 يوماً؟"),
      ] },
      { heading: "أربع معادلات تؤدي معظم العمل", blocks: [
        p("تسمى معادلات Power BI مقاييس. تغطي هذه الأربع صفحة أساسية للمبيعات والتحصيل. غيّر أسماء الجداول والأعمدة لتطابق ملفك، وأضف جدول تواريخ أولاً."),
        code("Net Sales = SUM ( Invoices[AmountBeforeVAT] )", "Last Month = CALCULATE ( [Net Sales], DATEADD ( 'Date'[Date], -1, MONTH ) )", "Margin % = DIVIDE ( [Net Sales] - SUM ( Invoices[Cost] ), [Net Sales] )", "Overdue = CALCULATE ( SUM ( Invoices[Balance] ), Invoices[DueDate] < TODAY () )"),
        p("لاحظ أن المبيعات تُحسب قبل الضريبة. استخدام الإجمالي يجعلها تبدو أعلى بنسبة 15% من الواقع، وهو من أسهل الأخطاء في تقارير المبيعات السعودية."),
      ] },
      { heading: "الفحص الذي يبني الثقة", blocks: [
        p("قبل عرض اللوحة على أحد، طابقها مع شهر مقفل في حساباتك:"),
        table(["البند", "مثال بالريال"],
          ["المبيعات في اللوحة", "1,150,000"],
          ["المبيعات في الحسابات", "1,000,000"],
          ["الفرق", "150,000"],
          ["السبب", "احتسبت اللوحة ضريبة 15%"]),
        p("ومن الأسباب المعتادة أيضاً: مرتجعات لم تُخصم، وفواتير ملغاة ما زالت محسوبة، وفواتير بتاريخ شهر ومرحّلة في شهر آخر. اكتب السبب وعالجه من المصدر، فالمدير الذي يجد رقماً خاطئاً واحداً لن يفتح الصفحة مرة أخرى."),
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
    sources: [{ label: "Skopx: مقارنة أسعار أدوات التقارير 2026", href: links.biPrices }, { label: "Okun Data: تكلفة بناء اللوحات 2026", href: links.biBuild }, { label: "مايكروسوفت: أسعار Power BI", href: links.msPrice }, { label: "Microsoft Learn: أنواع التراخيص", href: links.msLicence }],
  },
];
