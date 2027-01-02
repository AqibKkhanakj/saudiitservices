import { localSearch } from "@/data/local-search";
import { serviceDepth } from "@/data/service-depth";

export type ServiceIconName =
  | "globe"
  | "smartphone"
  | "code"
  | "workflow"
  | "users"
  | "building"
  | "chart"
  | "database"
  | "clipboard"
  | "kanban"
  | "package"
  | "plug"
  | "compass";

export type ServiceItem = {
  title: string;
  description: string;
};

export type ServiceStackLayer = {
  name: string;
  purpose: string;
  tools: string[];
};

export type ServiceExample = {
  title: string;
  context: string;
  output: string;
  benefit: string;
};

export type ServiceOutcomeBar = {
  label: string;
  before: number;
  after: number;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: ServiceIconName;
  summary: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  intro: string[];
  capabilities: ServiceItem[];
  solutions: ServiceItem[];
  benefits: ServiceItem[];
  technologies: string[];
  stack: ServiceStackLayer[];
  deliverables: ServiceItem[];
  industryFit: ServiceItem[];
  examples: ServiceExample[];
  outcomeBars: ServiceOutcomeBar[];
  process: ServiceItem[];
  useCases: ServiceItem[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

export type ServiceDepth = {
  h1: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  introExtra: string[];
  stack: ServiceStackLayer[];
  deliverables: ServiceItem[];
  industryFit: ServiceItem[];
  examples: ServiceExample[];
  outcomeBars: ServiceOutcomeBar[];
  faqsExtra: { question: string; answer: string }[];
};

type BaseService = Omit<
  Service,
  "h1" | "stack" | "deliverables" | "industryFit" | "examples" | "outcomeBars"
>;

const serviceRecords: BaseService[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    icon: "globe",
    summary:
      "Corporate websites, customer portals, and web applications built for organisations that need speed, credibility, and measurable enquiry flow.",
    seoTitle: "Web Development Company",
    seoDescription:
      "Professional web development company. Corporate websites, portals, and web applications for businesses locally and worldwide.",
    keywords: [
      "web development company",
      "corporate website development",
      "web application development",
    ],
    intro: [
      "A business website has to do more than look current. It must load quickly on mobile networks, present a trustworthy corporate identity, support Arabic-ready layouts, and convert visitors into consultations, quotations, and qualified enquiries.",
      "Earthscapes IT Solutions designs and develops websites and web applications for SMEs, startups, and enterprises. Work typically covers marketing sites, service catalogues, client portals, booking flows, and internal web tools that sit alongside existing business systems.",
    ],
    capabilities: [
      {
        title: "Corporate and service websites",
        description:
          "Structured pages for services, industries, and contact journeys, written for commercial search intent.",
      },
      {
        title: "Customer and partner portals",
        description:
          "Secure web portals for account access, document exchange, order status, and service requests.",
      },
      {
        title: "Web applications",
        description:
          "Browser-based operational tools for sales, operations, and management teams that need a single source of truth.",
      },
      {
        title: "Content and SEO foundations",
        description:
          "Clean URLs, metadata, structured data, performance, and bilingual architecture so English and Arabic can be published without rebuilding the site.",
      },
    ],
    solutions: [
      {
        title: "Lead-generation websites",
        description:
          "Pages and forms designed around consultation, quotation, and project-enquiry journeys.",
      },
      {
        title: "E-commerce and catalogue experiences",
        description:
          "Product and service catalogues with enquiry, quotation, or checkout flows suited to the operating model.",
      },
      {
        title: "Intranet and operations dashboards",
        description:
          "Internal web tools that replace scattered spreadsheets and email-based processes.",
      },
    ],
    benefits: [
      {
        title: "Stronger commercial presence",
        description:
          "A premium, consistent website helps buyers evaluate capability before the first meeting.",
      },
      {
        title: "Faster enquiry handling",
        description:
          "Clear service pages and structured forms reduce incomplete requests and back-and-forth.",
      },
      {
        title: "Room to grow",
        description:
          "A maintainable architecture makes it practical to add Arabic content, new services, and campaign pages later.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "REST and GraphQL APIs",
      "Headless CMS options",
      "Cloudflare",
      "Accessibility and Core Web Vitals practices",
    ],
    process: [
      {
        title: "Discovery",
        description:
          "Clarify audiences, services, conversion goals, content ownership, and any Arabic or integration requirements.",
      },
      {
        title: "Information architecture",
        description:
          "Define page structure, navigation, internal linking, and SEO templates before visual design begins.",
      },
      {
        title: "Design and build",
        description:
          "Create a responsive interface, implement reusable components, and connect forms or business systems.",
      },
      {
        title: "Launch and improve",
        description:
          "Test across devices, review performance and metadata, then support content updates after go-live.",
      },
    ],
    useCases: [
      {
        title: "Professional services firm",
        description:
          "A bilingual-ready corporate site with service pages, consultation forms, and clear positioning for enterprise buyers.",
      },
      {
        title: "Retail or hospitality brand",
        description:
          "A fast mobile website for offers, locations, bookings, and customer enquiries during peak seasons.",
      },
      {
        title: "Industrial supplier",
        description:
          "A catalogue and quotation portal that helps procurement teams request specifications and follow up online.",
      },
    ],
    faqs: [
      {
        question:
          "Do you build websites for companies locally and internationally?",
        answer:
          "Yes. We work with organisations locally, across the region, and worldwide. Delivery is structured around workshops, reviews, and documented requirements.",
      },
      {
        question: "Can the website support Arabic later?",
        answer:
          "Yes. Layout, typography, and routing are planned so Arabic and RTL can be added without redesigning the entire product.",
      },
    ],
    related: [
      "mobile-app-development",
      "digital-transformation-consulting",
      "api-development-integration",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development (iOS & Android)",
    shortTitle: "Mobile Apps",
    icon: "smartphone",
    summary:
      "iOS and Android applications for customer engagement, field operations, and internal teams.",
    seoTitle: "Mobile App Development Company",
    seoDescription:
      "Mobile app development company for iOS and Android. Customer apps, field-service apps, and enterprise mobile solutions.",
    keywords: [
      "mobile app development company",
      "iOS Android app development",
      "mobile app development worldwide",
    ],
    intro: [
      "Mobile usage is central to how customers, employees, and field teams operate. A useful app must be reliable on local networks, simple in Arabic and English contexts, and connected to the systems that already run the business.",
      "We plan and develop mobile applications for customer journeys, workforce operations, logistics visibility, and management reporting. The focus is on a maintainable product, not a one-off prototype that cannot be supported.",
    ],
    capabilities: [
      {
        title: "iOS and Android applications",
        description:
          "Native or cross-platform apps selected according to performance, device features, budget, and long-term ownership.",
      },
      {
        title: "Customer and loyalty apps",
        description:
          "Ordering, booking, account, notification, and service-request experiences for consumer and B2B audiences.",
      },
      {
        title: "Field and workforce apps",
        description:
          "Inspection, delivery, maintenance, and sales tools that work for teams moving between sites.",
      },
      {
        title: "Backend and admin consoles",
        description:
          "APIs, content controls, and operational dashboards so the app can be managed after launch.",
      },
    ],
    solutions: [
      {
        title: "Service booking and request apps",
        description:
          "Let customers schedule, track, and communicate without relying only on phone or WhatsApp threads.",
      },
      {
        title: "Operations companion apps",
        description:
          "Give supervisors live status on jobs, inventory movements, or approvals.",
      },
      {
        title: "Secure enterprise mobility",
        description:
          "Role-based access, audit-friendly workflows, and integration with CRM, ERP, or identity systems.",
      },
    ],
    benefits: [
      {
        title: "Closer customer access",
        description:
          "A well-designed app can shorten the path from interest to booking, order, or support request.",
      },
      {
        title: "Better field visibility",
        description:
          "Managers see work as it happens instead of waiting for end-of-day reports.",
      },
      {
        title: "Controlled product evolution",
        description:
          "A defined release process makes it easier to add features after the first version is in use.",
      },
    ],
    technologies: [
      "Swift",
      "Kotlin",
      "React Native",
      "Flutter",
      "REST APIs",
      "Push notifications",
      "Secure authentication",
      "App store release processes",
    ],
    process: [
      {
        title: "Product definition",
        description:
          "Identify users, core journeys, offline needs, language requirements, and success measures.",
      },
      {
        title: "UX and technical design",
        description:
          "Map screens, data flows, integrations, and the release plan for iOS and Android.",
      },
      {
        title: "Development and QA",
        description:
          "Build in increments, test on representative devices, and review security and performance.",
      },
      {
        title: "Store launch and support",
        description:
          "Prepare store listings, monitor early usage, and plan the next release cycle.",
      },
    ],
    useCases: [
      {
        title: "Hospitality operator",
        description:
          "A guest app for bookings, service requests, and timely notifications during high-occupancy periods.",
      },
      {
        title: "Logistics company",
        description:
          "A driver and dispatcher app for job assignment, proof of delivery, and exception reporting.",
      },
      {
        title: "Healthcare or clinic group",
        description:
          "An appointment and follow-up app connected to scheduling and patient communication workflows.",
      },
    ],
    faqs: [
      {
        question: "Should we build native apps or a cross-platform app?",
        answer:
          "The choice depends on device features, performance needs, timeline, and who will maintain the product. We recommend an approach after reviewing those constraints, rather than defaulting to one stack.",
      },
      {
        question: "Can the app connect to our existing systems?",
        answer:
          "Yes. Mobile products usually need APIs for CRM, ERP, payment, inventory, or identity systems. Integration scope is defined during discovery.",
      },
    ],
    related: [
      "web-development",
      "api-development-integration",
      "product-management",
    ],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    icon: "code",
    summary:
      "Purpose-built software for organisations whose processes, approvals, or commercial models do not fit packaged tools.",
    seoTitle: "Custom Software Development Services",
    seoDescription:
      "Custom software development services. Tailored business applications, workflow systems, and enterprise software for growing companies.",
    keywords: [
      "custom software development services",
      "software development company",
      "bespoke software",
    ],
    intro: [
      "Many businesses reach a point where spreadsheets, generic SaaS tools, and disconnected departmental systems slow decisions. Custom software is appropriate when the operating model, approval chain, or customer journey is specific enough that configuration alone is not enough.",
      "Earthscapes IT Solutions designs business applications around real workflows: quoting, contracting, service delivery, compliance records, inventory movements, and management reporting. The goal is software that staff will actually use.",
    ],
    capabilities: [
      {
        title: "Business application development",
        description:
          "Internal systems for operations, finance support, HR processes, and service delivery.",
      },
      {
        title: "Workflow and approval systems",
        description:
          "Replace informal email chains with tracked requests, roles, and audit history.",
      },
      {
        title: "Legacy modernisation",
        description:
          "Rebuild or wrap ageing applications so data and processes can move onto a supported platform.",
      },
      {
        title: "Multi-branch systems",
        description:
          "Software that supports several cities, warehouses, clinics, or project sites with consistent controls.",
      },
    ],
    solutions: [
      {
        title: "Quotation and contract platforms",
        description:
          "Standardise how commercial teams prepare offers, capture approvals, and hand work to delivery.",
      },
      {
        title: "Operations control systems",
        description: "Track jobs, assets, SLAs, and exceptions in one place.",
      },
      {
        title: "Industry-specific tools",
        description:
          "Applications shaped around logistics, healthcare administration, contracting, or professional services.",
      },
    ],
    benefits: [
      {
        title: "Fit to the operating model",
        description:
          "Teams spend less time forcing work into a tool that was designed for a different process.",
      },
      {
        title: "Cleaner data",
        description:
          "A single system of record reduces duplicate entry and conflicting reports.",
      },
      {
        title: "Ownership and flexibility",
        description:
          "The organisation can extend the software as services, branches, or regulations change.",
      },
    ],
    technologies: [
      "TypeScript",
      "Python",
      ".NET",
      "PostgreSQL",
      "SQL Server",
      "Cloud hosting",
      "Role-based access control",
      "API-first architecture",
    ],
    process: [
      {
        title: "Process and requirements analysis",
        description:
          "Document current workflows, exceptions, users, and reporting needs before proposing a solution.",
      },
      {
        title: "Solution design",
        description:
          "Define modules, data model, integrations, security, and phased delivery.",
      },
      {
        title: "Iterative build",
        description:
          "Release usable increments so stakeholders can validate the system against live work.",
      },
      {
        title: "Handover and evolution",
        description:
          "Train users, document administration, and plan enhancements after adoption.",
      },
    ],
    useCases: [
      {
        title: "Contracting company",
        description:
          "A project and variation system that tracks site progress, commercial changes, and client reporting.",
      },
      {
        title: "Distributor serving multiple branches",
        description:
          "Order, credit, and delivery software that reflects branch-level operations.",
      },
      {
        title: "Startup with a unique service model",
        description:
          "An MVP and subsequent product releases that encode the company’s actual workflow.",
      },
    ],
    faqs: [
      {
        question: "When is custom software better than packaged software?",
        answer:
          "Custom development is usually justified when the process is a competitive differentiator, when packaged tools require heavy workarounds, or when several systems must operate as one workflow.",
      },
      {
        question: "Can you start with a smaller first release?",
        answer:
          "Yes. A phased release reduces risk and lets the business validate the core workflow before expanding scope.",
      },
    ],
    related: [
      "it-business-analysis",
      "erp-solutions",
      "api-development-integration",
    ],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    shortTitle: "Automation",
    icon: "workflow",
    summary:
      "Automation of repetitive approvals, data entry, notifications, and hand-offs so teams can spend time on higher-value work.",
    seoTitle: "Business Automation Solutions",
    seoDescription:
      "Business automation solutions. Workflow automation, approvals, and system-to-system processes for SMEs and enterprises.",
    keywords: [
      "business automation solutions",
      "workflow automation",
      "business process automation",
    ],
    intro: [
      "Growth often exposes manual work: quotation follow-up, invoice checks, onboarding packs, service tickets, and management reports assembled by hand. Automation is most valuable when it removes delay and error from a process that already has a clear owner.",
      "We map the current process, identify exceptions, and implement automation that connects people and systems. The result should be measurable: shorter cycle times, fewer missed steps, and clearer accountability.",
    ],
    capabilities: [
      {
        title: "Workflow automation",
        description:
          "Route requests, approvals, and notifications according to role, value, or location.",
      },
      {
        title: "Document and data capture",
        description:
          "Reduce re-keying by extracting structured information from forms, emails, or operational files.",
      },
      {
        title: "System-to-system automation",
        description:
          "Keep CRM, ERP, finance, and support tools aligned without repeated manual updates.",
      },
      {
        title: "Exception handling",
        description:
          "Design human review points so automation does not hide unusual or high-risk cases.",
      },
    ],
    solutions: [
      {
        title: "Sales and quotation follow-up",
        description:
          "Trigger reminders, assign owners, and keep opportunity status current.",
      },
      {
        title: "Employee and vendor onboarding",
        description:
          "Collect documents, approvals, and system access through a tracked sequence.",
      },
      {
        title: "Service operations automation",
        description:
          "Create tickets, escalate overdue work, and notify customers at defined milestones.",
      },
    ],
    benefits: [
      {
        title: "Shorter cycle times",
        description:
          "Approvals and hand-offs move without waiting for someone to notice an email.",
      },
      {
        title: "Fewer processing errors",
        description:
          "Standard rules reduce missed fields, duplicate records, and inconsistent communication.",
      },
      {
        title: "Management visibility",
        description:
          "Leaders can see bottlenecks instead of reconstructing status from several inboxes.",
      },
    ],
    technologies: [
      "Workflow engines",
      "API integration",
      "RPA where appropriate",
      "Low-code platforms",
      "Custom automation services",
      "Notification and messaging channels",
      "Audit logging",
    ],
    process: [
      {
        title: "Process mapping",
        description:
          "Capture the current steps, volumes, exceptions, and systems involved.",
      },
      {
        title: "Automation design",
        description:
          "Decide what should be automated, what needs human judgement, and how failures are handled.",
      },
      {
        title: "Implementation",
        description:
          "Build the workflow, connect systems, and test with real sample cases.",
      },
      {
        title: "Adoption and measurement",
        description:
          "Train users and track cycle time, exception rates, and remaining manual work.",
      },
    ],
    useCases: [
      {
        title: "SME finance team",
        description:
          "Automate invoice intake, matching, and approval reminders before payment runs.",
      },
      {
        title: "Retail group with several branches",
        description:
          "Standardise stock transfer requests and promotional approval workflows.",
      },
      {
        title: "Facilities or maintenance provider",
        description:
          "Turn service requests into assigned jobs with SLA timers and completion evidence.",
      },
    ],
    faqs: [
      {
        question:
          "Do we need to replace our current systems to automate processes?",
        answer:
          "Not always. Many programmes start by connecting existing tools and removing manual transfers. Replacement is considered only when the current system cannot support the required workflow.",
      },
      {
        question: "How do you avoid automating a broken process?",
        answer:
          "We review the process first. Unnecessary steps are simplified before automation is applied.",
      },
    ],
    related: ["crm-development", "erp-solutions", "it-business-analysis"],
  },
  {
    slug: "crm-development",
    title: "CRM Development",
    shortTitle: "CRM",
    icon: "users",
    summary:
      "Customer relationship management systems that help sales and service teams manage leads, accounts, and follow-up with discipline.",
    seoTitle: "CRM Development Company",
    seoDescription:
      "ERP and CRM development company. Custom CRM systems, sales pipelines, and customer service platforms for businesses.",
    keywords: ["CRM development company", "custom CRM", "CRM software"],
    intro: [
      "A CRM is useful only if it matches how the commercial team actually sells and serves customers. In B2B markets, that often means longer cycles, multiple stakeholders, Arabic and English communication, and a need to coordinate sales with delivery.",
      "We implement and develop CRM solutions that capture enquiries, qualify opportunities, manage accounts, and give managers a reliable pipeline. Where a packaged CRM is the right base, we configure and integrate it. Where the process is distinctive, we build a tailored CRM.",
    ],
    capabilities: [
      {
        title: "Lead and opportunity management",
        description:
          "Capture website, campaign, and referral enquiries, then track them through a defined sales process.",
      },
      {
        title: "Account and contact records",
        description:
          "Maintain a single view of organisations, decision-makers, sites, and commercial history.",
      },
      {
        title: "Service and after-sales CRM",
        description:
          "Connect sales history with tickets, renewals, and account management.",
      },
      {
        title: "CRM integration",
        description:
          "Link CRM data with websites, ERP, email, telephony, and reporting tools.",
      },
    ],
    solutions: [
      {
        title: "B2B sales CRM",
        description:
          "Pipelines, activities, quotations, and forecast views for consultative selling.",
      },
      {
        title: "Customer service CRM",
        description:
          "Case management, SLAs, and knowledge support for service teams.",
      },
      {
        title: "Partner or channel CRM",
        description:
          "Visibility of referred opportunities and shared account activity.",
      },
    ],
    benefits: [
      {
        title: "Fewer lost enquiries",
        description:
          "Every qualified lead has an owner, a next action, and a visible status.",
      },
      {
        title: "More reliable forecasting",
        description:
          "Managers review pipeline based on recorded activity rather than informal updates.",
      },
      {
        title: "Better handover to delivery",
        description:
          "Won work carries the commercial context operations teams need.",
      },
    ],
    technologies: [
      "Custom CRM applications",
      "Leading CRM platforms",
      "REST APIs",
      "Email and form capture",
      "Role-based permissions",
      "Reporting dashboards",
      "Data migration tools",
    ],
    process: [
      {
        title: "Sales and service discovery",
        description:
          "Understand stages, roles, required fields, and reporting expectations.",
      },
      {
        title: "CRM design",
        description:
          "Define objects, pipelines, automations, permissions, and integrations.",
      },
      {
        title: "Build or configure",
        description:
          "Implement the CRM, migrate essential data, and connect enquiry sources.",
      },
      {
        title: "Enablement",
        description:
          "Train users and establish the operating rhythm for pipeline reviews.",
      },
    ],
    useCases: [
      {
        title: "IT or professional services firm",
        description:
          "Track consultations, proposals, and multi-stakeholder opportunities from first enquiry to signed work.",
      },
      {
        title: "Real-estate or contracting sales team",
        description:
          "Manage site visits, quotations, and follow-up across several projects or branches.",
      },
      {
        title: "B2B distributor",
        description:
          "Give account managers a shared view of customers, orders, and service issues.",
      },
    ],
    faqs: [
      {
        question: "Do you only build custom CRMs?",
        answer:
          "No. If a packaged CRM can support the process with reasonable configuration, that is often the more practical route. Custom CRM development is used when the commercial model requires it.",
      },
      {
        question: "Can website enquiries flow into the CRM?",
        answer:
          "Yes. Contact and quotation forms can create or update CRM records so sales teams do not re-enter leads.",
      },
    ],
    related: [
      "erp-solutions",
      "business-process-automation",
      "web-development",
    ],
  },
  {
    slug: "erp-solutions",
    title: "ERP Solutions",
    shortTitle: "ERP",
    icon: "building",
    summary:
      "ERP planning, implementation support, and custom extensions that connect finance, inventory, procurement, and operations for organisations.",
    seoTitle: "ERP Development Company",
    seoDescription:
      "ERP and CRM development company. ERP solutions, implementation support, and operational systems for enterprises and growing companies.",
    keywords: [
      "ERP development company",
      "ERP solutions",
      "ERP implementation",
    ],
    intro: [
      "ERP programmes succeed when finance, operations, and management agree on the processes the system must support. Companies often need inventory control, procurement, project costing, multi-branch reporting, and integration with commercial or industry tools.",
      "Earthscapes IT Solutions helps organisations select, implement, extend, and integrate ERP capabilities. We do not claim to be a substitute for every vendor’s licensed implementation partner. We focus on requirements, process fit, custom modules, data migration support, and the surrounding systems that make ERP useful day to day.",
    ],
    capabilities: [
      {
        title: "ERP requirements and fit-gap analysis",
        description:
          "Compare operational needs with packaged ERP capability before configuration or custom work begins.",
      },
      {
        title: "Implementation support",
        description:
          "Process design, data preparation, testing, and user readiness for core ERP modules.",
      },
      {
        title: "Custom ERP modules and extensions",
        description:
          "Add workflows or industry functions that the core product does not cover cleanly.",
      },
      {
        title: "ERP integration",
        description:
          "Connect ERP with CRM, e-commerce, warehouse, payroll, or reporting platforms.",
      },
    ],
    solutions: [
      {
        title: "Finance and operations alignment",
        description:
          "Give leadership a consistent view of orders, stock, costs, and receivables.",
      },
      {
        title: "Inventory and procurement control",
        description:
          "Support purchasing, goods receipt, and stock visibility across locations.",
      },
      {
        title: "Project and service ERP extensions",
        description:
          "Track job costs, utilisation, and billing for project-based businesses.",
      },
    ],
    benefits: [
      {
        title: "One operational record",
        description:
          "Departments work from shared data instead of reconciling separate files.",
      },
      {
        title: "Stronger control",
        description:
          "Approvals, stock movements, and financial postings become easier to audit.",
      },
      {
        title: "Scalable growth",
        description:
          "New branches, product lines, or entities can be added with less operational fragmentation.",
      },
    ],
    technologies: [
      "ERP platforms",
      "SQL databases",
      "Integration middleware",
      "Custom modules",
      "Data migration tooling",
      "Reporting and BI layers",
      "Access control and audit logs",
    ],
    process: [
      {
        title: "Operating model review",
        description:
          "Map finance, supply chain, sales, and delivery processes that the ERP must support.",
      },
      {
        title: "Fit-gap and roadmap",
        description:
          "Separate configuration, process change, integration, and custom development.",
      },
      {
        title: "Implementation waves",
        description:
          "Deliver core modules first, then extend once the foundation is stable.",
      },
      {
        title: "Stabilisation",
        description:
          "Support hypercare, reporting, and remaining process gaps after go-live.",
      },
    ],
    useCases: [
      {
        title: "Manufacturing business",
        description:
          "Connect production, inventory, procurement, and costing so plant and finance teams share the same numbers.",
      },
      {
        title: "Multi-branch trading company",
        description:
          "Standardise purchasing, stock, and sales order processing across branches.",
      },
      {
        title: "Project-based contractor",
        description:
          "Link project budgets, procurement, and billing to reduce month-end reconstruction.",
      },
    ],
    faqs: [
      {
        question: "Do you implement every ERP product?",
        answer:
          "We work according to the organisation’s chosen platform and internal capability. Scope is confirmed after reviewing the product, modules, and whether licensed partner involvement is required.",
      },
      {
        question: "Can ERP be introduced in phases?",
        answer:
          "Yes. Many organisations start with finance and inventory, then add manufacturing, projects, or advanced planning.",
      },
    ],
    related: [
      "crm-development",
      "business-intelligence",
      "data-platform-development",
    ],
  },
  {
    slug: "business-intelligence",
    title: "Business Intelligence & Data Analytics",
    shortTitle: "BI & Analytics",
    icon: "chart",
    summary:
      "Dashboards, reporting, and analytics that help leadership teams see performance clearly and act on trusted numbers.",
    seoTitle: "Business Intelligence Services",
    seoDescription:
      "Business intelligence services. Data analytics, dashboards, and reporting solutions for SMEs and enterprises.",
    keywords: [
      "business intelligence services",
      "data analytics",
      "BI dashboards",
    ],
    intro: [
      "Leaders cannot manage what they cannot see. Many organisations still assemble weekly reports from spreadsheets, ERP exports, and departmental files. Business intelligence turns those sources into consistent indicators for sales, operations, finance, and service quality.",
      "We design BI solutions around decisions, not around charts for their own sake. That includes metric definitions, data quality, access control, and dashboards that managers will open because they answer operational questions.",
    ],
    capabilities: [
      {
        title: "Management dashboards",
        description:
          "Executive and departmental views of revenue, operations, service levels, and exceptions.",
      },
      {
        title: "Self-service reporting",
        description:
          "Controlled access so analysts can explore data without creating conflicting unofficial reports.",
      },
      {
        title: "KPI design",
        description:
          "Define measures, owners, and refresh cycles before visual design begins.",
      },
      {
        title: "Analytics for operations",
        description:
          "Identify bottlenecks in sales, logistics, utilisation, or customer service.",
      },
    ],
    solutions: [
      {
        title: "Sales and pipeline analytics",
        description:
          "Track conversion, cycle time, and account performance across teams or cities.",
      },
      {
        title: "Operations and supply-chain reporting",
        description:
          "Monitor inventory, fulfilment, downtime, and service commitments.",
      },
      {
        title: "Financial performance views",
        description:
          "Combine operational and finance data for margin, cost, and cash visibility.",
      },
    ],
    benefits: [
      {
        title: "Faster management decisions",
        description:
          "Teams spend less time preparing reports and more time interpreting them.",
      },
      {
        title: "Shared definitions",
        description:
          "A common KPI set reduces arguments about whose spreadsheet is correct.",
      },
      {
        title: "Earlier exception detection",
        description:
          "Issues in stock, collections, or service levels become visible before month-end.",
      },
    ],
    technologies: [
      "Power BI",
      "SQL",
      "Python analytics",
      "Data warehouses",
      "ETL pipelines",
      "Excel modernisation",
      "Role-based dashboard access",
    ],
    process: [
      {
        title: "Decision and KPI workshop",
        description:
          "Identify the questions leadership needs answered and the decisions those answers support.",
      },
      {
        title: "Data assessment",
        description:
          "Review sources, quality, ownership, and the transformations required.",
      },
      {
        title: "Model and dashboard build",
        description: "Create the reporting model, visuals, and access rules.",
      },
      {
        title: "Adoption",
        description:
          "Train users and retire duplicate reports once the new views are trusted.",
      },
    ],
    useCases: [
      {
        title: "Retail group",
        description:
          "Compare branch sales, stock turns, and promotion performance across locations.",
      },
      {
        title: "Healthcare administrator",
        description:
          "Monitor appointment utilisation, waiting times, and service volumes without manual collation.",
      },
      {
        title: "Logistics operator",
        description:
          "Track on-time delivery, exception rates, and fleet or partner performance.",
      },
    ],
    faqs: [
      {
        question: "Do we need a data warehouse before starting BI?",
        answer:
          "Not always. Some reporting can begin from well-structured operational systems. A warehouse or data platform becomes important when sources multiply or historical analysis is required.",
      },
      {
        question: "Can dashboards be restricted by role or branch?",
        answer:
          "Yes. Access control is part of the design so managers see the data relevant to their responsibility.",
      },
    ],
    related: [
      "data-platform-development",
      "erp-solutions",
      "digital-transformation-consulting",
    ],
  },
  {
    slug: "data-platform-development",
    title: "Data Platform Development",
    shortTitle: "Data Platforms",
    icon: "database",
    summary:
      "Data platforms that collect, organise, and serve reliable information for analytics, applications, and operational decision-making.",
    seoTitle: "Data Analytics and Data Platform Solutions",
    seoDescription:
      "Data analytics and data platform solutions. Design and build data warehouses, pipelines, and governed data services for organisations.",
    keywords: [
      "data analytics and data platform solutions",
      "data platform development",
      "data warehouse",
    ],
    intro: [
      "Analytics and digital products depend on data that is complete, timely, and understood. As organisations add ERP, CRM, e-commerce, IoT, and partner feeds, informal extracts stop being sufficient.",
      "We design data platforms that ingest source systems, apply agreed transformations, and serve reporting, applications, and future analytics use cases. Governance, security, and operational ownership are treated as part of the platform, not as an afterthought.",
    ],
    capabilities: [
      {
        title: "Data architecture",
        description:
          "Define sources, domains, storage, access patterns, and the boundary between operational and analytical systems.",
      },
      {
        title: "Pipelines and integration",
        description:
          "Move and transform data on a schedule or near-real-time basis with monitoring.",
      },
      {
        title: "Warehousing and modelling",
        description:
          "Create subject-area models for finance, customers, operations, and assets.",
      },
      {
        title: "Data quality and governance",
        description:
          "Establish ownership, validation rules, lineage, and access policies.",
      },
    ],
    solutions: [
      {
        title: "Analytics data platforms",
        description: "A foundation for BI, planning, and management reporting.",
      },
      {
        title: "Operational data services",
        description:
          "APIs and curated datasets that applications can consume safely.",
      },
      {
        title: "Migration and consolidation",
        description:
          "Bring fragmented departmental data into a managed environment.",
      },
    ],
    benefits: [
      {
        title: "Trusted reporting inputs",
        description:
          "Dashboards and models draw from governed data rather than ad-hoc extracts.",
      },
      {
        title: "Faster new use cases",
        description:
          "Once the platform exists, additional reports or applications take less integration effort.",
      },
      {
        title: "Better control of sensitive data",
        description:
          "Access, retention, and audit practices can be applied consistently.",
      },
    ],
    technologies: [
      "SQL data warehouses",
      "Cloud data services",
      "ETL and ELT pipelines",
      "Python",
      "API data services",
      "Data quality checks",
      "Identity and access management",
    ],
    process: [
      {
        title: "Landscape assessment",
        description:
          "Inventory systems, data owners, volumes, and current reporting pain points.",
      },
      {
        title: "Platform design",
        description:
          "Choose architecture, security model, and the first data domains to onboard.",
      },
      {
        title: "Build and validate",
        description:
          "Implement pipelines, models, and quality checks against source reconciliations.",
      },
      {
        title: "Operate and extend",
        description:
          "Monitor jobs, document ownership, and add domains as demand grows.",
      },
    ],
    useCases: [
      {
        title: "Enterprise with several core systems",
        description:
          "Combine ERP, CRM, and service data so leadership reporting no longer depends on manual merges.",
      },
      {
        title: "Digital product team",
        description:
          "Provide clean event and customer data for product analytics and personalisation.",
      },
      {
        title: "Industrial operator",
        description:
          "Collect operational readings and maintenance records for reliability and planning analysis.",
      },
    ],
    faqs: [
      {
        question: "Is a data platform only for large enterprises?",
        answer:
          "No. Growing SMEs often need a modest platform once reporting depends on more than one system. Scope should match data volume and decision needs.",
      },
      {
        question: "How does this differ from BI dashboards?",
        answer:
          "Dashboards present information. A data platform prepares, stores, and governs the information those dashboards and applications rely on.",
      },
    ],
    related: [
      "business-intelligence",
      "api-development-integration",
      "digital-transformation-consulting",
    ],
  },
  {
    slug: "it-business-analysis",
    title: "IT Business Analysis",
    shortTitle: "Business Analysis",
    icon: "clipboard",
    summary:
      "Structured discovery that turns business goals into clear requirements, process maps, and delivery priorities for technology projects.",
    seoTitle: "IT Business Analysis Services",
    seoDescription:
      "IT business analysis services. Requirements, process mapping, and solution definition for software and digital transformation projects.",
    keywords: [
      "IT business analysis",
      "business analyst IT consulting",
      "requirements analysis",
    ],
    intro: [
      "Technology projects fail more often from unclear requirements than from coding difficulty. Business analysis creates a shared understanding of the problem, the users, the constraints, and the outcome the organisation is willing to fund.",
      "We facilitate workshops, document processes, and produce requirements that designers, developers, and business owners can use. The work is practical: it should reduce rework, not generate unused documentation.",
    ],
    capabilities: [
      {
        title: "Stakeholder discovery",
        description:
          "Identify decision-makers, users, and operational constraints across departments and locations.",
      },
      {
        title: "Process mapping",
        description:
          "Document current and target workflows, including exceptions and hand-offs.",
      },
      {
        title: "Requirements specification",
        description:
          "Write functional and non-functional requirements, user stories, and acceptance criteria.",
      },
      {
        title: "Solution options",
        description:
          "Compare process change, configuration, integration, and custom development before build starts.",
      },
    ],
    solutions: [
      {
        title: "Pre-project definition",
        description:
          "Clarify scope, success measures, and investment rationale before a vendor or internal team is mobilised.",
      },
      {
        title: "Delivery-phase analysis",
        description:
          "Keep requirements current as design and testing reveal new detail.",
      },
      {
        title: "Change impact assessment",
        description:
          "Identify training, data, and policy changes required for adoption.",
      },
    ],
    benefits: [
      {
        title: "Clearer investment decisions",
        description:
          "Sponsors can see what will be delivered, what is out of scope, and what success looks like.",
      },
      {
        title: "Less delivery rework",
        description:
          "Teams build against agreed requirements rather than assumptions.",
      },
      {
        title: "Better vendor conversations",
        description:
          "Quotations become comparable when the problem is defined in the same terms.",
      },
    ],
    technologies: [
      "Process modelling",
      "User story mapping",
      "Requirements repositories",
      "Workshop facilitation",
      "Prototyping support",
      "Traceability matrices",
    ],
    process: [
      {
        title: "Initiation",
        description:
          "Confirm objectives, stakeholders, constraints, and the decisions the analysis must support.",
      },
      {
        title: "Elicitation",
        description:
          "Interview users, observe work, and review existing documents and systems.",
      },
      {
        title: "Analysis and validation",
        description:
          "Model processes, write requirements, and confirm them with stakeholders.",
      },
      {
        title: "Handover to delivery",
        description:
          "Support estimation, backlog creation, and acceptance planning.",
      },
    ],
    useCases: [
      {
        title: "ERP or CRM selection",
        description:
          "Define must-have processes so software demonstrations can be evaluated consistently.",
      },
      {
        title: "Custom portal project",
        description:
          "Specify customer, partner, and internal journeys before design begins.",
      },
      {
        title: "Multi-department transformation",
        description:
          "Align operations, finance, and IT on the future process and the systems that will support it.",
      },
    ],
    faqs: [
      {
        question: "Can business analysis be done as a standalone engagement?",
        answer:
          "Yes. Some organisations need a defined requirements pack before requesting quotations or starting internal delivery.",
      },
      {
        question: "Do you work with our internal subject-matter experts?",
        answer:
          "Yes. Analysis depends on access to the people who run the process. We structure workshops so their time is used efficiently.",
      },
    ],
    related: [
      "it-project-management",
      "product-management",
      "digital-transformation-consulting",
    ],
  },
  {
    slug: "it-project-management",
    title: "IT Project Management",
    shortTitle: "Project Management",
    icon: "kanban",
    summary:
      "Delivery leadership for software, infrastructure, and digital programmes so scope, risk, vendors, and stakeholders stay aligned.",
    seoTitle: "IT Project Management Services",
    seoDescription:
      "IT project management services. Plan, govern, and deliver software and digital projects for organisations locally and worldwide.",
    keywords: [
      "IT project management",
      "software project management",
      "IT project manager",
    ],
    intro: [
      "IT projects involve more than a delivery team. Sponsors, vendors, operations, security, and end users all affect whether a system is adopted. Project management provides the cadence, decisions, and transparency required to keep that group moving.",
      "We support software implementations, custom development, integrations, and transformation workstreams. The emphasis is on realistic plans, visible risks, and acceptance criteria that operations teams can live with after go-live.",
    ],
    capabilities: [
      {
        title: "Planning and mobilisation",
        description:
          "Define scope, milestones, governance, dependencies, and communication routines.",
      },
      {
        title: "Vendor and workstream coordination",
        description:
          "Keep internal teams and external suppliers aligned to the same plan.",
      },
      {
        title: "Risk, issue, and change control",
        description: "Record decisions and prevent silent scope growth.",
      },
      {
        title: "Go-live and handover",
        description:
          "Prepare cutover, training, hypercare, and operational ownership.",
      },
    ],
    solutions: [
      {
        title: "Delivery management for a single project",
        description:
          "Day-to-day control of a defined software or implementation initiative.",
      },
      {
        title: "Programme coordination",
        description:
          "Align several related projects, such as ERP, CRM, and reporting.",
      },
      {
        title: "Recovery support",
        description:
          "Re-baseline a delayed project with a clearer scope and decision path.",
      },
    ],
    benefits: [
      {
        title: "Visible progress",
        description:
          "Sponsors receive status based on milestones and risks, not informal reassurance.",
      },
      {
        title: "Controlled change",
        description:
          "New requests are assessed for impact before they enter delivery.",
      },
      {
        title: "Safer go-live",
        description:
          "Readiness criteria reduce the chance of launching an unprepared operation.",
      },
    ],
    technologies: [
      "Delivery plans and RAID logs",
      "Agile and hybrid methods",
      "Issue tracking tools",
      "Steering reporting",
      "Test and cutover planning",
      "Benefits tracking",
    ],
    process: [
      {
        title: "Mobilise",
        description:
          "Confirm governance, baseline scope, and establish reporting.",
      },
      {
        title: "Deliver",
        description:
          "Run the cadence, manage dependencies, and keep stakeholders informed.",
      },
      {
        title: "Assure",
        description:
          "Track quality, testing, training, and operational readiness.",
      },
      {
        title: "Close",
        description:
          "Complete handover, capture lessons, and confirm remaining actions.",
      },
    ],
    useCases: [
      {
        title: "Multi-vendor implementation",
        description:
          "Coordinate an ERP vendor, an integration partner, and internal process owners.",
      },
      {
        title: "Customer platform launch",
        description:
          "Manage website, CRM, and operations readiness as one release.",
      },
      {
        title: "Branch rollout",
        description: "Sequence training and cutover across multiple sites.",
      },
    ],
    faqs: [
      {
        question: "Do you only manage projects that you also develop?",
        answer:
          "Project management can support our delivery work or provide independent coordination around other suppliers, depending on the engagement.",
      },
      {
        question: "Which delivery method do you use?",
        answer:
          "We use the method that fits the work: iterative delivery for product development, and more structured control where compliance, vendors, or cutover risk require it.",
      },
    ],
    related: [
      "it-business-analysis",
      "product-management",
      "digital-transformation-consulting",
    ],
  },
  {
    slug: "product-management",
    title: "Product Management",
    shortTitle: "Product Management",
    icon: "package",
    summary:
      "Product direction for digital services and software products, from discovery and roadmap through release priorities and outcome measurement.",
    seoTitle: "Product Management Services",
    seoDescription:
      "Product management services for software and digital products. Discovery, roadmaps, and release planning for startups and enterprises.",
    keywords: [
      "product management",
      "digital product management",
      "software product owner",
    ],
    intro: [
      "A product is not finished at launch. Customer expectations, operations feedback, and commercial priorities continue to change. Product management keeps a digital service focused on the outcomes that matter, rather than on an unprioritised list of features.",
      "We support internal platforms and customer-facing products. Work includes discovery, roadmap design, backlog quality, release planning, and the measures used to decide what comes next.",
    ],
    capabilities: [
      {
        title: "Product discovery",
        description:
          "Validate user needs, commercial goals, and constraints before committing a large build.",
      },
      {
        title: "Roadmapping",
        description:
          "Sequence outcomes and releases so stakeholders share a realistic view of progress.",
      },
      {
        title: "Backlog and acceptance",
        description:
          "Keep stories, priorities, and acceptance criteria usable for design and engineering.",
      },
      {
        title: "Outcome measurement",
        description:
          "Define the indicators that show whether a release improved the intended journey.",
      },
    ],
    solutions: [
      {
        title: "New product definition",
        description:
          "Shape an MVP and the path from first release to a supportable service.",
      },
      {
        title: "Existing product improvement",
        description:
          "Review usage, friction, and operational cost, then prioritise the next increments.",
      },
      {
        title: "Internal platform product ownership",
        description:
          "Treat employee systems as products with users, service levels, and a roadmap.",
      },
    ],
    benefits: [
      {
        title: "Clearer priorities",
        description:
          "Teams work on the few changes most likely to improve adoption or commercial results.",
      },
      {
        title: "Reduced wasted build",
        description:
          "Features are tested against a problem statement before they consume a full delivery cycle.",
      },
      {
        title: "Better stakeholder alignment",
        description:
          "Roadmaps explain trade-offs instead of implying that every request can ship at once.",
      },
    ],
    technologies: [
      "Discovery interviews",
      "Journey mapping",
      "Roadmap tools",
      "Analytics and event tracking",
      "Experiment design",
      "Release planning",
    ],
    process: [
      {
        title: "Frame the product",
        description:
          "Define users, value proposition, constraints, and success measures.",
      },
      {
        title: "Discover and prioritise",
        description:
          "Test assumptions and rank opportunities by impact and effort.",
      },
      {
        title: "Guide delivery",
        description:
          "Keep the backlog ready and decisions timely during design and build.",
      },
      {
        title: "Learn after release",
        description: "Review adoption and outcomes, then adjust the roadmap.",
      },
    ],
    useCases: [
      {
        title: "Startup launching a new service",
        description:
          "Define the first release around a narrow, valuable customer journey.",
      },
      {
        title: "Enterprise customer portal",
        description:
          "Prioritise self-service features that reduce support load without compromising control.",
      },
      {
        title: "Internal operations platform",
        description:
          "Sequence modules so each release removes a real operational bottleneck.",
      },
    ],
    faqs: [
      {
        question:
          "How is product management different from project management?",
        answer:
          "Project management focuses on delivering an agreed scope. Product management focuses on what should be built next and whether it creates the intended outcome.",
      },
      {
        question: "Can you work alongside our internal product owner?",
        answer:
          "Yes. Support can range from coaching and discovery facilitation to interim product leadership.",
      },
    ],
    related: [
      "mobile-app-development",
      "web-development",
      "it-project-management",
    ],
  },
  {
    slug: "api-development-integration",
    title: "API Development & System Integration",
    shortTitle: "APIs & Integration",
    icon: "plug",
    summary:
      "APIs and integrations that connect websites, apps, ERP, CRM, payment, and operational systems without manual re-entry.",
    seoTitle: "API Development and System Integration",
    seoDescription:
      "API development and system integration services. Connect ERP, CRM, websites, and operational platforms for businesses.",
    keywords: [
      "API development",
      "system integration company",
      "ERP CRM integration",
    ],
    intro: [
      "Most organisations already own several systems. The cost appears when staff copy data between them, or when customers wait because a website cannot see inventory, pricing, or order status. Integration turns those systems into a working landscape.",
      "We design APIs and integration flows with security, error handling, and monitoring in mind. The objective is reliable exchange of the data each process needs, not a fragile point-to-point tangle that nobody can support.",
    ],
    capabilities: [
      {
        title: "API design and development",
        description:
          "Create documented, versioned APIs for internal systems, partners, and digital channels.",
      },
      {
        title: "Application integration",
        description:
          "Connect CRM, ERP, e-commerce, finance, logistics, and identity platforms.",
      },
      {
        title: "Partner and government-adjacent interfaces",
        description:
          "Implement the technical exchange required by banks, logistics providers, or other counterparties, subject to their specifications.",
      },
      {
        title: "Integration monitoring",
        description:
          "Log failures, retries, and reconciliations so issues are visible to operations.",
      },
    ],
    solutions: [
      {
        title: "Website and CRM integration",
        description:
          "Send enquiries, quotations, and customer updates into the commercial system of record.",
      },
      {
        title: "Order-to-cash integration",
        description:
          "Align orders, inventory, invoicing, and fulfilment status.",
      },
      {
        title: "Master data synchronisation",
        description:
          "Keep customers, products, and locations consistent across platforms.",
      },
    ],
    benefits: [
      {
        title: "Less duplicate entry",
        description: "Teams stop maintaining the same record in several tools.",
      },
      {
        title: "Faster customer response",
        description:
          "Channels can show accurate status because they read from connected systems.",
      },
      {
        title: "A foundation for automation",
        description:
          "Once systems can exchange data reliably, workflow automation becomes practical.",
      },
    ],
    technologies: [
      "REST APIs",
      "GraphQL where appropriate",
      "Webhooks",
      "Message queues",
      "API gateways",
      "OAuth and secure credentials",
      "Integration monitoring",
    ],
    process: [
      {
        title: "Interface inventory",
        description:
          "Identify systems, data owners, volumes, and the processes that depend on each exchange.",
      },
      {
        title: "Contract design",
        description:
          "Define payloads, security, error handling, and versioning.",
      },
      {
        title: "Build and reconcile",
        description:
          "Implement the integration and prove that records match across systems.",
      },
      {
        title: "Operate",
        description: "Monitor failures and document support procedures.",
      },
    ],
    useCases: [
      {
        title: "E-commerce and ERP connection",
        description:
          "Publish stock and prices online, then return orders to fulfilment and finance.",
      },
      {
        title: "Field app and operations system",
        description:
          "Send job updates from mobile devices into the back-office platform in near real time.",
      },
      {
        title: "Multi-branch customer records",
        description:
          "Synchronise account data so sales and service teams in different cities see the same history.",
      },
    ],
    faqs: [
      {
        question: "What if a vendor system has limited integration options?",
        answer:
          "We assess available APIs, exports, and supported connectors first. If a clean interface does not exist, we document the constraint and the safest workable alternative.",
      },
      {
        question: "Do you document the APIs you build?",
        answer:
          "Yes. Integration work includes interface documentation so internal teams or future suppliers can maintain it.",
      },
    ],
    related: [
      "custom-software-development",
      "business-process-automation",
      "data-platform-development",
    ],
  },
  {
    slug: "digital-transformation-consulting",
    title: "Digital Transformation & IT Consulting",
    shortTitle: "IT Consulting",
    icon: "compass",
    summary:
      "Practical IT consulting and digital transformation support aligned with operational goals and the wider digital economy.",
    seoTitle: "IT Consulting Company & Digital Transformation",
    seoDescription:
      "IT consulting company and digital transformation services. Roadmaps, architecture, and delivery guidance for SMEs and enterprises.",
    keywords: [
      "IT consulting company",
      "digital transformation services",
      "IT company",
    ],
    intro: [
      "Digital transformation is useful when it improves a specific operating result: shorter service cycles, better control, new revenue channels, or more reliable reporting. Many organisations are also aligning technology investment with growth, localisation of capability, and the broader direction of Vision 2030.",
      "Earthscapes IT Solutions provides IT consulting that stays close to delivery. We help leadership assess the current landscape, choose a realistic sequence of initiatives, and connect strategy to the software, data, and process work required to execute it.",
    ],
    capabilities: [
      {
        title: "Technology and process assessment",
        description:
          "Review systems, data, skills, and pain points that currently limit performance.",
      },
      {
        title: "Digital roadmap design",
        description:
          "Prioritise initiatives by value, dependency, risk, and organisational readiness.",
      },
      {
        title: "Architecture guidance",
        description:
          "Recommend how applications, integrations, and data platforms should fit together.",
      },
      {
        title: "Delivery advisory",
        description:
          "Support vendor selection, governance, and the operating model needed after implementation.",
      },
    ],
    solutions: [
      {
        title: "SME digitisation programmes",
        description:
          "Move core commercial and operational processes onto reliable systems without overbuilding.",
      },
      {
        title: "Enterprise modernisation",
        description:
          "Plan the replacement or integration of ageing applications and reporting practices.",
      },
      {
        title: "Customer experience transformation",
        description:
          "Connect website, mobile, CRM, and service operations around a clearer customer journey.",
      },
    ],
    benefits: [
      {
        title: "Investment clarity",
        description:
          "Leadership can see which initiatives should come first and why.",
      },
      {
        title: "Fewer disconnected projects",
        description:
          "Websites, apps, ERP, and analytics are planned as parts of one operating model.",
      },
      {
        title: "Practical alignment with national digital priorities",
        description:
          "Programmes can support efficiency, service quality, and data-driven management without relying on slogans.",
      },
    ],
    technologies: [
      "Current-state assessments",
      "Target architecture",
      "Roadmaps and business cases",
      "Vendor evaluation support",
      "Operating model design",
      "Benefits tracking",
    ],
    process: [
      {
        title: "Diagnose",
        description:
          "Understand strategy, operations, systems, and the constraints that matter.",
      },
      {
        title: "Design the path",
        description:
          "Agree target capabilities, sequencing, and the measures of progress.",
      },
      {
        title: "Enable delivery",
        description:
          "Support mobilisation of the first initiatives and the governance around them.",
      },
      {
        title: "Review outcomes",
        description: "Assess adoption and benefits, then adjust the roadmap.",
      },
    ],
    useCases: [
      {
        title: "Growing SME",
        description:
          "Replace spreadsheet-led operations with a sequenced plan for CRM, finance visibility, and customer channels.",
      },
      {
        title: "Family business expanding across cities",
        description:
          "Standardise processes and systems before opening additional branches.",
      },
      {
        title: "Enterprise modernisation programme",
        description:
          "Coordinate application, data, and process workstreams so transformation is not reduced to a single software purchase.",
      },
    ],
    faqs: [
      {
        question: "Is consulting separate from implementation?",
        answer:
          "It can be. Some organisations need an independent roadmap first. Others want consulting connected directly to design and delivery.",
      },
      {
        question: "How do you relate this work to Vision 2030?",
        answer:
          "We treat Vision 2030 as context for digital capability, service quality, and economic diversification. Recommendations stay grounded in the organisation’s own operating goals.",
      },
    ],
    related: [
      "it-business-analysis",
      "business-intelligence",
      "custom-software-development",
    ],
  },
  {
  "slug": "seo-services",
  "title": "SEO Services",
  "shortTitle": "SEO",
  "icon": "chart",
  "summary": "Technical SEO, Arabic and English content, and local search work that helps buyers find your business on Google.",
  "seoTitle": "SEO Services",
  "seoDescription": "SEO services for businesses.",
  "keywords": [
    "SEO services"
  ],
  "intro": [
    "Most buyers search before they call. If your pages are missing, slow, or unclear, that search ends at a competitor. SEO is the ongoing work of making your website easy for Google to read and useful for the person searching.",
    "Earthscapes IT Solutions handles search engine optimisation for businesses in Saudi Arabia: a technical audit, keyword research in Arabic and English, page improvements, local search, and plain reporting. Because we also build websites, technical fixes do not wait for a third party."
  ],
  "capabilities": [
    {
      "title": "Technical SEO audit",
      "description": "Crawling, indexing, speed, mobile usability, duplicate pages, redirects, sitemap, and structured data, listed in order of impact."
    },
    {
      "title": "Arabic and English keyword research",
      "description": "The terms buyers actually type in each language, grouped by service, city, and intent. Arabic terms are researched separately, not translated."
    },
    {
      "title": "On-page and content work",
      "description": "Titles, headings, service pages, articles, and internal links written for people first."
    },
    {
      "title": "Local SEO",
      "description": "Google Business Profile setup and accuracy, consistent company details, and city-focused pages where you really serve those cities."
    }
  ],
  "solutions": [
    {
      "title": "SEO for a new website",
      "description": "Page structure, URLs, and metadata planned before launch, so the site can be indexed cleanly from the first day."
    },
    {
      "title": "Recovery of an existing website",
      "description": "Find why pages are not showing or traffic has dropped, then fix the causes."
    },
    {
      "title": "E-commerce SEO",
      "description": "Category and product pages, filters, duplicate content, and product structured data for online stores."
    }
  ],
  "benefits": [
    {
      "title": "Enquiries that do not stop with the ad budget",
      "description": "Organic visits can keep arriving after the work is done, although results build over months."
    },
    {
      "title": "A clearer website",
      "description": "Fixes for search usually make the site faster and easier for customers too."
    },
    {
      "title": "Decisions from real data",
      "description": "Search Console and analytics show what people searched, what they opened, and what they did next."
    }
  ],
  "technologies": [
    "Google Search Console",
    "Google Analytics",
    "Google Business Profile",
    "Bing Webmaster Tools",
    "Schema.org structured data",
    "PageSpeed Insights"
  ],
  "process": [
    {
      "title": "Audit",
      "description": "Review the website, current visibility, competitors, and the searches that matter to your sales."
    },
    {
      "title": "Plan",
      "description": "Agree priority pages, keywords, fixes, content, and how progress will be measured."
    },
    {
      "title": "Implement",
      "description": "Apply technical fixes, improve pages, publish content, and submit changes to search engines."
    },
    {
      "title": "Report and adjust",
      "description": "Review queries, pages, and enquiries each month and set the next actions."
    }
  ],
  "useCases": [
    {
      "title": "Contractor or industrial supplier",
      "description": "Appear when procurement teams search for a specific capability in a specific city."
    },
    {
      "title": "Clinic or education centre",
      "description": "Make services, location, hours, and booking easy to find on mobile search."
    },
    {
      "title": "Online store",
      "description": "Bring buyers to category and product pages without paying for every click."
    }
  ],
  "faqs": [
    {
      "question": "Can you guarantee the first position on Google?",
      "answer": "No. Nobody can honestly guarantee a ranking. We commit to clear work, correct technical foundations, useful content, and transparent reporting."
    },
    {
      "question": "How long does SEO take?",
      "answer": "Technical fixes can be picked up within days or weeks, while competitive keywords usually take several months. Competition and the age of the website affect the timeline."
    }
  ],
  "related": [
    "web-development",
    "ecommerce-development",
    "business-intelligence"
  ]
},
  {
  "slug": "ecommerce-development",
  "title": "E-commerce Development",
  "shortTitle": "E-commerce",
  "icon": "package",
  "summary": "Online stores in Arabic and English, built on Salla, Zid, Shopify, WooCommerce, or custom code, with payments, delivery, and stock connected.",
  "seoTitle": "E-commerce Development",
  "seoDescription": "E-commerce development for businesses.",
  "keywords": [
    "ecommerce development"
  ],
  "intro": [
    "An online store is more than a product list. Buyers need to find the item, trust the seller, pay the way they prefer, and receive the order. The business needs stock, invoices, and delivery to stay in step.",
    "Earthscapes IT Solutions builds and improves online stores for businesses in Saudi Arabia. We help you choose between a hosted platform such as Salla, Zid, or Shopify and a custom build, then handle design, setup, integrations, launch, and support."
  ],
  "capabilities": [
    {
      "title": "Store design and setup",
      "description": "Arabic and English storefronts with right-to-left layout, clear categories, and a short checkout on mobile."
    },
    {
      "title": "Payments and delivery",
      "description": "Connection of mada, cards, Apple Pay, instalment services, cash on delivery, and courier services through the providers you sign up with."
    },
    {
      "title": "Catalogue and stock",
      "description": "Products, variants, prices, and stock levels, connected to ERP or POS where needed."
    },
    {
      "title": "Mobile shopping apps",
      "description": "iOS and Android apps for stores and multi-vendor marketplaces, with an admin system."
    }
  ],
  "solutions": [
    {
      "title": "Salla, Zid, or Shopify store",
      "description": "A faster start for standard retail needs, set up and customised around your brand."
    },
    {
      "title": "WooCommerce or custom store",
      "description": "For rules, integrations, or ownership needs that hosted platforms do not cover."
    },
    {
      "title": "Multi-vendor marketplace",
      "description": "Several sellers in one app or website, with orders, commissions, and reporting managed centrally."
    }
  ],
  "benefits": [
    {
      "title": "Sales outside opening hours",
      "description": "Customers can order at any time from a phone."
    },
    {
      "title": "Fewer manual errors",
      "description": "Orders, stock, and invoices do not have to be retyped between systems."
    },
    {
      "title": "Clear numbers",
      "description": "See which products, campaigns, and cities produce orders."
    }
  ],
  "technologies": [
    "Salla",
    "Zid",
    "Shopify",
    "WooCommerce",
    "Next.js",
    "React Native",
    "Flutter",
    "Payment gateway APIs",
    "Courier APIs",
    "ZATCA e-invoicing"
  ],
  "process": [
    {
      "title": "Discovery",
      "description": "Products, order volume, payment and delivery needs, languages, and existing systems."
    },
    {
      "title": "Platform and design",
      "description": "Choose the platform, plan the pages and checkout, and agree the design."
    },
    {
      "title": "Build and connect",
      "description": "Set up the catalogue, payments, delivery, invoicing, and analytics."
    },
    {
      "title": "Launch and support",
      "description": "Test real orders, train your team, publish, and improve from results."
    }
  ],
  "useCases": [
    {
      "title": "Fashion retailer",
      "description": "A mobile app or store with sizes, colours, offers, and order tracking."
    },
    {
      "title": "Food or specialty producer",
      "description": "Delivery areas, repeat orders, and stock that matches what can be shipped."
    },
    {
      "title": "Wholesaler",
      "description": "Business customer prices, minimum quantities, and quotation requests."
    }
  ],
  "faqs": [
    {
      "question": "Should we use Salla, Zid, Shopify, or a custom store?",
      "answer": "A hosted platform is usually the sensible start for standard selling. A custom store fits special rules, several vendors, or deep integration. We compare cost and limits before you decide."
    },
    {
      "question": "What do we need before selling online in Saudi Arabia?",
      "answer": "You generally need a commercial registration or freelance document and a bank account, plus accounts with your payment and delivery providers. Confirm current requirements with the official authorities."
    }
  ],
  "related": [
    "web-development",
    "mobile-app-development",
    "seo-services"
  ]
},
  {
  "slug": "ai-solutions",
  "title": "AI Solutions",
  "shortTitle": "AI Solutions",
  "icon": "workflow",
  "summary": "Practical AI for business: Arabic and English chatbots, document data extraction, forecasting, and search across company files.",
  "seoTitle": "AI Solutions",
  "seoDescription": "AI solutions for businesses.",
  "keywords": [
    "AI solutions"
  ],
  "intro": [
    "Artificial intelligence is useful when it removes a real piece of work: answering the same customer questions, typing figures from invoices, or searching through hundreds of files for one answer.",
    "Earthscapes IT Solutions helps businesses in Saudi Arabia choose one such task, test AI on it with real examples, and connect it to the systems already in use, with a person checking what matters."
  ],
  "capabilities": [
    {
      "title": "Chatbots and assistants",
      "description": "Answer common questions in Arabic and English on your website or messaging channels, and hand over to a person when needed."
    },
    {
      "title": "Document data extraction",
      "description": "Read invoices, forms, and orders, then send the fields to your ERP or database for review."
    },
    {
      "title": "Forecasting",
      "description": "Use past sales, stock, or demand data to estimate what is likely to be needed next."
    },
    {
      "title": "Search across company files",
      "description": "Ask a question in plain language and get an answer that points to the source document."
    }
  ],
  "solutions": [
    {
      "title": "AI inside an existing system",
      "description": "Add one AI feature to your ERP, CRM, website, or app through an API."
    },
    {
      "title": "A focused assistant",
      "description": "A tool for one team, such as customer service, sales, or HR, limited to approved content."
    },
    {
      "title": "A short pilot",
      "description": "Test one use case on a small scale, measure the result, then decide whether to continue."
    }
  ],
  "benefits": [
    {
      "title": "Faster replies",
      "description": "Customers get answers to routine questions at any hour."
    },
    {
      "title": "Less typing",
      "description": "Staff review extracted data instead of entering it by hand."
    },
    {
      "title": "Better planning",
      "description": "Estimates give purchasing and operations an earlier warning."
    }
  ],
  "technologies": [
    "Large language model APIs",
    "Python",
    "OCR",
    "REST APIs"
  ],
  "process": [
    {
      "title": "Choose the task",
      "description": "Pick a repeated task and agree how success will be measured."
    },
    {
      "title": "Test with your data",
      "description": "Try the approach on real examples and record where it gets things wrong."
    },
    {
      "title": "Build and connect",
      "description": "Add permissions, human review, logging, and links to your systems."
    },
    {
      "title": "Launch and monitor",
      "description": "Train the team, watch accuracy and cost, and adjust."
    }
  ],
  "useCases": [
    {
      "title": "Customer service",
      "description": "Replies to frequent questions about orders, hours, and services."
    },
    {
      "title": "Accounts",
      "description": "Invoice details captured and prepared for checking before posting."
    },
    {
      "title": "Operations",
      "description": "Stock and demand estimates to support purchasing."
    }
  ],
  "faqs": [
    {
      "question": "Does the chatbot work in Arabic?",
      "answer": "Yes, it can be set up for Arabic and English. We test it with your own questions first, because dialects and product names affect accuracy."
    },
    {
      "question": "Can AI make mistakes?",
      "answer": "Yes. That is why we keep a person in the loop for payments, legal matters, and anything a customer relies on."
    }
  ],
  "related": [
    "business-process-automation",
    "data-platform-development",
    "api-development-integration"
  ]
},
];

export const services: Service[] = serviceRecords.map((service) => {
  const depth = serviceDepth[service.slug];
  const local = localSearch[service.slug].en;
  if (!depth) {
    throw new Error(`Missing SEO depth content for service: ${service.slug}`);
  }

  return {
    ...service,
    h1: depth.h1,
    seoTitle: local.title,
    seoDescription: local.description,
    keywords: [...new Set([...depth.keywords, ...local.keywords])],
    intro: [...service.intro, ...depth.introExtra],
    stack: depth.stack,
    deliverables: depth.deliverables,
    industryFit: depth.industryFit,
    examples: depth.examples,
    outcomeBars: depth.outcomeBars,
    faqs: [...service.faqs, ...depth.faqsExtra, local.faq],
    technologies: Array.from(
      new Set([
        ...service.technologies,
        ...depth.stack.flatMap((layer) => layer.tools),
      ]),
    ),
  };
});

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(service: Service): Service[] {
  return service.related
    .map((slug) => getService(slug))
    .filter((item): item is Service => Boolean(item));
}
