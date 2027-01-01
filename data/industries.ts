export type Industry = {
  slug: string;
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  intro: string[];
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  examples: {
    title: string;
    context: string;
    output: string;
    benefit: string;
  }[];
  faqs: { question: string; answer: string }[];
  relatedServices: string[];
};

export const industries: Industry[] = [
  {
    slug: "retail",
    title: "Retail",
    summary:
      "Digital channels, inventory visibility, and customer systems for retailers operating in stores and online.",
    seoTitle: "IT Solutions for Retail Businesses in Saudi Arabia",
    seoDescription:
      "Retail IT solutions: e-commerce websites, CRM, inventory integration, and analytics for stores, catalogues, and omnichannel operations.",
    keywords: [
      "retail IT solutions",
      "retail software",
      "omnichannel retail systems",
    ],
    intro: [
      "Retailers often manage stores, marketplaces, social selling, and seasonal demand at the same time. Technology has to keep product, price, stock, and customer communication consistent.",
      "We support retail organisations with websites, mobile experiences, CRM, inventory-related integrations, and reporting that branch and head-office teams can use.",
      "The useful outcome is not a new channel for its own sake. It is fewer stock conflicts, faster replenishment decisions, and a customer record that survives beyond a single campaign.",
    ],
    challenges: [
      {
        title: "Fragmented channels",
        description:
          "Store, website, and marketplace activity can produce conflicting stock and customer records.",
      },
      {
        title: "Limited customer visibility",
        description:
          "Without a usable CRM, repeat purchase and service follow-up depend on individual staff memory.",
      },
      {
        title: "Slow reporting",
        description:
          "Branch performance is often assembled after the fact, which delays replenishment and promotion decisions.",
      },
    ],
    solutions: [
      {
        title: "Commerce and catalogue platforms",
        description:
          "Websites and apps that present products clearly and capture orders or enquiries.",
      },
      {
        title: "CRM and loyalty foundations",
        description:
          "Customer records, campaigns, and service history that support repeat business.",
      },
      {
        title: "Retail analytics",
        description:
          "Dashboards for sales, stock movement, and branch comparison.",
      },
    ],
    examples: [
      {
        title: "Branch retailer adding a direct enquiry channel",
        context:
          "Customers ask for availability by phone, and branches answer from local memory.",
        output:
          "A catalogue website, branch stock view, and CRM capture for follow-up.",
        benefit:
          "Head office sees demand, and customers get a consistent answer.",
      },
    ],
    faqs: [
      {
        question: "Can retail systems connect stores and online sales?",
        answer:
          "Yes, when the source systems can share product, price, and stock data. We confirm those interfaces before promising a single omnichannel view.",
      },
    ],
    relatedServices: [
      "ecommerce-development",
      "web-development",
      "crm-development",
      "business-intelligence",
    ],
  },
  {
    slug: "logistics",
    title: "Logistics",
    summary:
      "Operational software, tracking, and integration for logistics and supply-chain teams.",
    seoTitle: "IT Solutions for Logistics Companies in Saudi Arabia",
    seoDescription:
      "Logistics software: operations platforms, driver apps, proof of delivery, and ERP integration for transport and supply-chain companies.",
    keywords: [
      "logistics software",
      "fleet and delivery app",
      "supply chain IT solutions",
    ],
    intro: [
      "Logistics performance depends on timely information: job status, proof of delivery, exceptions, and customer communication. Manual dispatch updates do not scale across multiple operating sites.",
      "We help logistics operators connect customer requests, field activity, and back-office systems so operations managers can see work as it happens.",
      "The commercial benefit is earlier billing, fewer status calls, and a record that customers and finance can both trust.",
    ],
    challenges: [
      {
        title: "Limited live visibility",
        description:
          "Dispatchers and customers often wait for phone updates instead of seeing job status.",
      },
      {
        title: "Disconnected billing",
        description:
          "Completed work can take too long to reach invoicing because evidence sits in messages or paper.",
      },
      {
        title: "Partner coordination",
        description:
          "Subcontractors and warehouse systems may not share a common operational record.",
      },
    ],
    solutions: [
      {
        title: "Operations platforms",
        description:
          "Job, fleet, or shipment systems with assignment, status, and exception handling.",
      },
      {
        title: "Driver and field apps",
        description:
          "Mobile tools for task lists, proof of delivery, and incident reporting.",
      },
      {
        title: "Customer and ERP integration",
        description:
          "Share status with clients and pass completed work into finance systems.",
      },
    ],
    examples: [
      {
        title: "Proof-of-delivery flow for a distribution fleet",
        context:
          "Drivers send photos on WhatsApp, and billing waits for someone to match them to jobs.",
        output:
          "A driver app, job record, and integration into invoice-ready status.",
        benefit:
          "Operations and finance work from the same completed-job evidence.",
      },
    ],
    faqs: [
      {
        question: "Do logistics apps need to work with weak mobile signal?",
        answer:
          "Often yes. We confirm offline or delayed-sync needs during discovery so field teams are not blocked when coverage drops.",
      },
    ],
    relatedServices: [
      "mobile-app-development",
      "api-development-integration",
      "custom-software-development",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    summary:
      "Administrative, scheduling, and reporting systems for clinics and healthcare groups.",
    seoTitle: "IT Solutions for Healthcare Organisations in Saudi Arabia",
    seoDescription:
      "Healthcare IT solutions for scheduling, patient communication, operations, and reporting. Administrative software for clinics and healthcare groups.",
    keywords: [
      "healthcare IT solutions",
      "clinic management software",
      "healthcare appointment systems",
    ],
    intro: [
      "Healthcare organisations need reliable administration: appointments, patient communication, staff coordination, billing support, and management reporting. Technology should reduce friction for staff and patients while respecting privacy and access control.",
      "We focus on operational and digital-channel systems. Clinical device or regulated medical-software claims are outside the scope of this website.",
      "A well-scoped first release usually improves booking, reminders, and operational reporting before any wider system replacement.",
    ],
    challenges: [
      {
        title: "Appointment and enquiry load",
        description:
          "Front desks spend significant time confirming visits and answering repeated questions.",
      },
      {
        title: "Scattered records",
        description:
          "Administrative information may sit across booking tools, spreadsheets, and finance systems.",
      },
      {
        title: "Limited operational reporting",
        description:
          "Utilisation, waiting times, and service volumes can be difficult to review consistently.",
      },
    ],
    solutions: [
      {
        title: "Booking and communication channels",
        description:
          "Web and mobile journeys for appointments, reminders, and service information.",
      },
      {
        title: "Administrative workflow systems",
        description:
          "Internal tools for referrals, approvals, and multi-clinic coordination.",
      },
      {
        title: "Management dashboards",
        description:
          "Operational reporting for clinic managers and group leadership.",
      },
    ],
    examples: [
      {
        title: "Appointment journey for a multi-clinic group",
        context:
          "Each clinic confirms visits by phone, and no-shows are only visible after the session.",
        output: "Online booking, reminders, and a utilisation dashboard.",
        benefit:
          "Front desks handle exceptions, and managers see capacity earlier.",
      },
    ],
    faqs: [
      {
        question: "Do you build clinical or diagnostic software?",
        answer:
          "This website covers administrative, scheduling, communication, and reporting systems. Regulated clinical software is outside the published scope.",
      },
    ],
    relatedServices: [
      "web-development",
      "custom-software-development",
      "business-intelligence",
    ],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    summary:
      "Guest-facing and operations technology for hotels, serviced stays, and hospitality groups, including peak-demand periods.",
    seoTitle: "IT Solutions for Hospitality Businesses in Saudi Arabia",
    seoDescription:
      "Hospitality software: booking websites, guest apps, and operations systems for hotels and hospitality groups.",
    keywords: [
      "hospitality software",
      "hotel website development",
      "guest service systems",
    ],
    intro: [
      "Hospitality operations depend on timely guest communication and coordinated service. Demand can change quickly around seasons, events, and weekends.",
      "We support hospitality teams with websites, booking journeys, guest-service tools, and reporting that helps managers prepare for occupancy peaks.",
      "The practical goal is a direct channel that stays accurate, plus an operations view of requests that currently disappear into informal messages.",
    ],
    challenges: [
      {
        title: "Peak-period pressure",
        description:
          "Enquiries, arrivals, and service requests can overwhelm informal communication channels.",
      },
      {
        title: "Inconsistent guest information",
        description:
          "Offers, availability, and property details may differ between channels.",
      },
      {
        title: "Limited service tracking",
        description:
          "Housekeeping, maintenance, and guest requests can be hard to follow through to completion.",
      },
    ],
    solutions: [
      {
        title: "Direct booking and enquiry websites",
        description:
          "Fast, mobile-first sites that present the property and capture reservations or requests.",
      },
      {
        title: "Guest and staff apps",
        description:
          "Service requests, notifications, and task assignment for on-property teams.",
      },
      {
        title: "Operations reporting",
        description:
          "Visibility of occupancy-related workload, service times, and recurring issues.",
      },
    ],
    examples: [
      {
        title: "Direct booking site for a serviced-stay operator",
        context:
          "Most enquiries arrive through messaging apps, and availability answers are inconsistent.",
        output:
          "A mobile website with enquiry or booking flow and an operations inbox.",
        benefit:
          "Guests get a clear path, and staff stop reconstructing requests from chat history.",
      },
    ],
    faqs: [
      {
        question: "Can hospitality websites support Arabic later?",
        answer:
          "Yes. Layout and content structure are planned so Arabic and RTL can be added without rebuilding the product.",
      },
    ],
    relatedServices: [
      "web-development",
      "mobile-app-development",
      "business-process-automation",
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    summary:
      "ERP support, operational visibility, and data platforms for manufacturers and industrial suppliers.",
    seoTitle: "IT Solutions for Manufacturing Companies in Saudi Arabia",
    seoDescription:
      "Manufacturing IT solutions, including ERP, production visibility, integration, and analytics for industrial companies.",
    keywords: [
      "manufacturing IT solutions",
      "factory ERP",
      "industrial analytics",
    ],
    intro: [
      "Manufacturers and industrial suppliers need dependable information across procurement, production, quality, maintenance, and finance. Spreadsheet control becomes risky as volumes, sites, or customer requirements increase.",
      "We support manufacturing organisations with ERP-related work, custom operational tools, integration, and analytics that connect plant activity to commercial decisions.",
      "The first useful step is usually a trusted view of orders, materials, and delivery risk, not a wholesale replacement of every plant system.",
    ],
    challenges: [
      {
        title: "Limited production visibility",
        description:
          "Supervisors may not see material, downtime, or order status until the end of a shift.",
      },
      {
        title: "Disconnected quality and maintenance records",
        description:
          "Issues are harder to analyse when evidence sits in separate files.",
      },
      {
        title: "Slow commercial response",
        description:
          "Sales teams cannot confirm lead times if inventory and production data are delayed.",
      },
    ],
    solutions: [
      {
        title: "ERP and inventory control",
        description: "Align purchasing, stock, production orders, and costing.",
      },
      {
        title: "Shop-floor and maintenance tools",
        description:
          "Capture operational events that planners and managers need.",
      },
      {
        title: "Industrial analytics",
        description:
          "Dashboards for throughput, downtime, quality, and delivery performance.",
      },
    ],
    examples: [
      {
        title: "Order and material visibility for an industrial supplier",
        context: "Sales promises dates from an outdated stock sheet.",
        output:
          "ERP stock rules, a simple production status view, and a sales dashboard.",
        benefit:
          "Quotations use current availability, and planners see shortages earlier.",
      },
    ],
    faqs: [
      {
        question: "Do you replace the entire factory system at once?",
        answer:
          "Not by default. Many manufacturers start with inventory, order visibility, or reporting, then extend once the first process is stable.",
      },
    ],
    relatedServices: [
      "erp-solutions",
      "data-platform-development",
      "business-intelligence",
    ],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    summary:
      "CRM, project, and knowledge systems for consulting, legal, engineering, and other professional firms.",
    seoTitle: "IT Solutions for Professional Services Firms in Saudi Arabia",
    seoDescription:
      "CRM, project systems, client portals, and websites for professional services firms, including consultancies and B2B practices.",
    keywords: [
      "professional services IT",
      "consultancy CRM",
      "client portal development",
    ],
    intro: [
      "Professional services firms sell expertise and delivery capacity. Their systems need to support opportunity management, proposal quality, project control, time or milestone tracking, and a credible digital presence.",
      "We help professional firms present their services clearly and run client work with better commercial and delivery visibility.",
      "Buyers in this market often evaluate the firm online before a meeting. The website and the delivery systems should tell the same story.",
    ],
    challenges: [
      {
        title: "Informal pipeline management",
        description:
          "Opportunities can stall when follow-up depends on individual inboxes.",
      },
      {
        title: "Weak project visibility",
        description:
          "Partners may not see utilisation, delivery risk, or unbilled work in time.",
      },
      {
        title: "Underused client channels",
        description:
          "Document exchange and status updates often remain email-heavy.",
      },
    ],
    solutions: [
      {
        title: "Corporate websites and thought-leadership structures",
        description:
          "Service pages and enquiry journeys that support business development.",
      },
      {
        title: "CRM and proposal workflows",
        description: "Track opportunities, stakeholders, and next actions.",
      },
      {
        title: "Project and client portals",
        description:
          "Give delivery teams and clients a controlled place to share status and documents.",
      },
    ],
    examples: [
      {
        title: "Pipeline and proposal tracking for a consultancy",
        context:
          "Partners cannot see which proposals are waiting on the client or on internal review.",
        output:
          "A CRM pipeline, proposal stages, and a simple delivery dashboard.",
        benefit:
          "Business development and delivery share one view of upcoming work.",
      },
    ],
    faqs: [
      {
        question:
          "Can a professional firm start with the website and add CRM later?",
        answer:
          "Yes. Many firms first need a credible service website and enquiry capture, then connect those leads to a CRM once the sales process is agreed.",
      },
    ],
    relatedServices: [
      "crm-development",
      "web-development",
      "it-project-management",
    ],
  },
  {
    slug: "construction-real-estate",
    title: "Construction and Real Estate",
    summary:
      "Project, sales, and document systems for contractors, developers, and real-estate operators.",
    seoTitle: "IT Solutions for Construction and Real Estate in Saudi Arabia",
    seoDescription:
      "Construction and real estate IT solutions: project tracking, CRM, document control, and reporting for contractors and developers.",
    keywords: [
      "construction software",
      "real estate CRM",
      "contractor IT solutions",
    ],
    intro: [
      "Construction and real-estate organisations coordinate sites, subcontractors, buyers, and finance. Information often lives in drawings, spreadsheets, and messaging groups.",
      "We help these organisations present capability online, track opportunities or units, control project documents, and give managers a current view of progress and commercial status.",
    ],
    challenges: [
      {
        title: "Site and office disconnect",
        description:
          "Progress, variations, and material needs reach the office late.",
      },
      {
        title: "Informal sales follow-up",
        description:
          "Buyer or tenant leads sit with individual brokers or sales staff.",
      },
      {
        title: "Document sprawl",
        description:
          "Drawings, approvals, and handover packs are hard to retrieve.",
      },
    ],
    solutions: [
      {
        title: "Capability websites and project enquiry flows",
        description:
          "Help clients and buyers evaluate the organisation and request information.",
      },
      {
        title: "CRM for sales and leasing",
        description: "Track leads, visits, reservations, and follow-up.",
      },
      {
        title: "Project and document systems",
        description:
          "Give site and commercial teams a shared operational record.",
      },
    ],
    examples: [
      {
        title: "Lead-to-reservation tracking for a developer",
        context: "Sales teams keep buyer interest in personal phones.",
        output:
          "A CRM with visit logging, reservation status, and management reporting.",
        benefit:
          "Leadership sees pipeline quality, and follow-up does not depend on one person.",
      },
    ],
    faqs: [
      {
        question: "Can construction systems start with document control only?",
        answer:
          "Yes. A focused first release around drawings, RFIs, or site reports is often more adoptable than a full project ERP on day one.",
      },
    ],
    relatedServices: [
      "crm-development",
      "custom-software-development",
      "web-development",
    ],
  },
  {
    slug: "education",
    title: "Education",
    summary:
      "Enrolment, communication, and administration systems for schools, training providers, and education groups.",
    seoTitle: "IT Solutions for Education Organisations in Saudi Arabia",
    seoDescription:
      "Education IT solutions: enrolment websites, student communication, administration workflows, and reporting for schools and training providers.",
    keywords: [
      "education IT solutions",
      "school administration software",
      "training provider systems",
    ],
    intro: [
      "Education providers manage enquiries, enrolment, schedules, parent or learner communication, and fee-related administration. Peak periods can overwhelm informal channels.",
      "We support education organisations with websites, enquiry and enrolment journeys, internal workflows, and reporting. Academic assessment engines are scoped separately when required.",
    ],
    challenges: [
      {
        title: "Enquiry and enrolment peaks",
        description:
          "Admissions teams repeat the same answers and lose track of follow-up.",
      },
      {
        title: "Scattered learner records",
        description:
          "Attendance, communication, and fee status may sit in different files.",
      },
      {
        title: "Limited management reporting",
        description:
          "Leaders cannot easily see enrolment, capacity, or service issues.",
      },
    ],
    solutions: [
      {
        title: "Public websites and enquiry journeys",
        description:
          "Clear programme information and structured admission requests.",
      },
      {
        title: "Administration workflows",
        description: "Enrolment, document collection, and internal approvals.",
      },
      {
        title: "Communication and reporting",
        description: "Reminders, status updates, and management dashboards.",
      },
    ],
    examples: [
      {
        title: "Admissions pipeline for a training provider",
        context:
          "Course enquiries arrive from the website, phone, and social channels with no shared list.",
        output: "A website form, CRM pipeline, and enrolment checklist.",
        benefit:
          "Admissions can follow every enquiry, and management sees conversion by programme.",
      },
    ],
    faqs: [
      {
        question: "Do you build learning management systems?",
        answer:
          "We can scope learner portals and administration systems. A full LMS is recommended only when content delivery and assessment needs justify it.",
      },
    ],
    relatedServices: [
      "web-development",
      "crm-development",
      "business-process-automation",
    ],
  },
  {
    slug: "energy",
    title: "Energy and Utilities",
    summary:
      "Operational, asset, and reporting systems for energy services, facilities, and industrial support organisations.",
    seoTitle: "IT Solutions for Energy and Utilities in Saudi Arabia",
    seoDescription:
      "IT solutions for energy services and utilities support companies: field operations, asset records, integration, and management reporting.",
    keywords: [
      "energy IT solutions",
      "utilities field service software",
      "industrial operations systems",
    ],
    intro: [
      "Energy services and utilities-support organisations depend on field execution, asset history, safety-related records, and contract reporting. Delayed information creates both operational and commercial risk.",
      "We support these organisations with field apps, work-order systems, integration, and dashboards. We do not claim specialist industrial-control or SCADA engineering on this website.",
    ],
    challenges: [
      {
        title: "Field work recorded late",
        description:
          "Job completion and findings arrive after the crew has left site.",
      },
      {
        title: "Asset history gaps",
        description:
          "Maintenance evidence is hard to retrieve for the next visit or audit.",
      },
      {
        title: "Contract reporting effort",
        description:
          "Client reports are assembled manually from several sources.",
      },
    ],
    solutions: [
      {
        title: "Work-order and field systems",
        description: "Assignment, checklists, evidence, and completion status.",
      },
      {
        title: "Asset and maintenance records",
        description: "A usable history for planners and supervisors.",
      },
      {
        title: "Integration and reporting",
        description:
          "Connect operations to finance and produce contract dashboards.",
      },
    ],
    examples: [
      {
        title: "Work-order evidence for a maintenance contractor",
        context: "Client reports are rebuilt from photos and paper checklists.",
        output:
          "A field app, asset history, and a monthly performance dashboard.",
        benefit:
          "Contract reporting takes less assembly, and repeat faults become visible.",
      },
    ],
    faqs: [
      {
        question: "Do you implement industrial control systems?",
        answer:
          "No. Published scope covers business, field-operations, integration, and reporting systems, not SCADA or plant-control engineering.",
      },
    ],
    relatedServices: [
      "mobile-app-development",
      "custom-software-development",
      "business-intelligence",
    ],
  },
  {
    slug: "financial-services",
    title: "Financial Services",
    summary:
      "Client, workflow, and reporting systems for financial firms that need control, auditability, and reliable data.",
    seoTitle: "IT Solutions for Financial Services Firms in Saudi Arabia",
    seoDescription:
      "IT solutions for financial services firms: client portals, workflow automation, CRM, integration, and governed reporting.",
    keywords: [
      "financial services IT",
      "fintech software development",
      "financial workflow automation",
    ],
    intro: [
      "Financial firms need controlled processes: onboarding, approvals, document collection, client communication, and reporting. Informal tools create audit and service risk.",
      "We support workflow, CRM, portals, integration, and reporting. Regulated core-banking or licensed financial-product claims are outside this website unless separately agreed.",
    ],
    challenges: [
      {
        title: "Onboarding friction",
        description:
          "Client documents and checks move through email with little status visibility.",
      },
      {
        title: "Weak audit trails",
        description: "Approvals are hard to reconstruct after the fact.",
      },
      {
        title: "Reporting delays",
        description:
          "Management packs depend on manual extracts from several systems.",
      },
    ],
    solutions: [
      {
        title: "Client portals and CRM",
        description: "Controlled document exchange and relationship history.",
      },
      {
        title: "Workflow automation",
        description:
          "Onboarding, approvals, and exception queues with audit logs.",
      },
      {
        title: "Governed reporting",
        description:
          "Dashboards built on agreed data definitions and access rules.",
      },
    ],
    examples: [
      {
        title: "Client onboarding workflow",
        context:
          "Relationship managers chase documents, and compliance cannot see the queue.",
        output: "A case workflow with required documents, checks, and status.",
        benefit:
          "Onboarding is visible, and the audit trail is part of the process.",
      },
    ],
    faqs: [
      {
        question: "Do you provide core banking systems?",
        answer:
          "Published scope covers portals, workflows, CRM, integration, and reporting. Core banking or licensed product platforms are assessed separately.",
      },
    ],
    relatedServices: [
      "business-process-automation",
      "crm-development",
      "data-platform-development",
    ],
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    summary:
      "Storefronts, catalogues, order operations, and integrations for online sellers.",
    seoTitle: "E-commerce Development and IT Solutions in Saudi Arabia",
    seoDescription:
      "E-commerce development: online stores, catalogues, payment and inventory integration, CRM, and analytics for digital sellers.",
    keywords: [
      "ecommerce development company",
      "online store development",
      "ecommerce integration",
    ],
    intro: [
      "E-commerce depends on mobile speed, clear product information, reliable checkout or enquiry, and operations that can fulfil what the storefront promises.",
      "We build storefronts and catalogues, connect payments or ERP where required, and give operators reporting on orders, stock, and customer follow-up.",
    ],
    challenges: [
      {
        title: "Slow mobile shopping journeys",
        description:
          "Heavy pages and unclear product data reduce completed orders or enquiries.",
      },
      {
        title: "Stock and order disconnect",
        description: "The website can sell what the warehouse cannot fulfil.",
      },
      {
        title: "Weak post-purchase follow-up",
        description: "Customer history is lost after the first order.",
      },
    ],
    solutions: [
      {
        title: "Storefront and catalogue development",
        description:
          "Fast product journeys with clear enquiry or checkout paths.",
      },
      {
        title: "Payment, inventory, and ERP integration",
        description: "Keep orders and stock aligned with operations.",
      },
      {
        title: "CRM and analytics",
        description:
          "Follow-up, repeat purchase, and channel performance reporting.",
      },
    ],
    examples: [
      {
        title: "Catalogue and order flow for a specialty retailer",
        context:
          "Orders arrive by social message and are copied into a spreadsheet.",
        output:
          "A mobile storefront, order admin, and stock-aware fulfilment list.",
        benefit:
          "The team fulfils from one order record and can see which products actually sell.",
      },
    ],
    faqs: [
      {
        question: "Do you integrate local payment providers?",
        answer:
          "Yes, when the merchant account and provider APIs are available. Provider onboarding remains the merchant’s responsibility.",
      },
    ],
    relatedServices: [
      "ecommerce-development",
      "seo-services",
      "web-development",
      "api-development-integration",
      "crm-development",
    ],
  },
  {
    slug: "food-beverage",
    title: "Food and Beverage",
    summary:
      "Ordering, branch operations, and inventory visibility for restaurants, cafes, and food businesses.",
    seoTitle: "IT Solutions for Food and Beverage Businesses in Saudi Arabia",
    seoDescription:
      "Food and beverage IT solutions: ordering websites and apps, branch operations, inventory visibility, and reporting.",
    keywords: [
      "restaurant app development",
      "F&B software",
      "food business IT solutions",
    ],
    intro: [
      "Food and beverage operators manage peak demand, branch consistency, suppliers, and customer ordering. Informal tools break down when volume rises.",
      "We support ordering channels, branch operations tools, inventory visibility, and reporting. Kitchen hardware selection is handled with the operator’s existing vendors.",
    ],
    challenges: [
      {
        title: "Peak-hour order load",
        description:
          "Phone and walk-in demand overwhelms staff and increases errors.",
      },
      {
        title: "Branch inconsistency",
        description: "Menus, prices, and availability differ across locations.",
      },
      {
        title: "Weak cost visibility",
        description:
          "Waste and supplier variance are hard to see until month-end.",
      },
    ],
    solutions: [
      {
        title: "Ordering websites and apps",
        description:
          "Direct customer channels with clear menus and order status.",
      },
      {
        title: "Branch operations tools",
        description:
          "Order queues, availability, and simple operational controls.",
      },
      {
        title: "Inventory and reporting",
        description: "Stock, sales, and branch comparison for operators.",
      },
    ],
    examples: [
      {
        title: "Direct ordering for a multi-branch cafe group",
        context:
          "Peak orders arrive by phone, and branches run out of items without updating the menu.",
        output:
          "A mobile ordering site, branch availability controls, and a sales dashboard.",
        benefit:
          "Staff take fewer phone orders, and managers see which branches and items perform.",
      },
    ],
    faqs: [
      {
        question: "Can ordering connect to an existing POS?",
        answer:
          "Sometimes. We confirm the POS integration options first. If no reliable interface exists, we scope a practical operating model rather than promising a fragile connection.",
      },
    ],
    relatedServices: [
      "web-development",
      "mobile-app-development",
      "business-intelligence",
    ],
  },
  {
    slug: "automotive",
    title: "Automotive",
    summary:
      "Sales, service, and parts systems for dealers, workshops, and automotive service networks.",
    seoTitle: "IT Solutions for Automotive Businesses in Saudi Arabia",
    seoDescription:
      "Automotive IT solutions: dealer websites, service booking, workshop workflows, CRM, and parts visibility.",
    keywords: [
      "automotive software",
      "car dealer website",
      "workshop management systems",
    ],
    intro: [
      "Automotive businesses combine vehicle or parts sales with workshop service. Customers expect booking, status updates, and a credible digital presence.",
      "We support dealer and workshop websites, service booking, CRM, parts visibility, and reporting across sales and after-sales.",
    ],
    challenges: [
      {
        title: "Service booking by phone only",
        description:
          "Workshops lose appointments and cannot plan bay capacity.",
      },
      {
        title: "Disconnected sales and service history",
        description:
          "The next conversation starts without the last visit or quotation.",
      },
      {
        title: "Parts visibility gaps",
        description:
          "Advisors cannot confirm availability without calling the store.",
      },
    ],
    solutions: [
      {
        title: "Dealer and workshop websites",
        description:
          "Inventory or service information with booking and enquiry journeys.",
      },
      {
        title: "Service CRM and booking",
        description: "Appointments, reminders, and customer history.",
      },
      {
        title: "Parts and operations reporting",
        description: "Availability, job status, and branch performance.",
      },
    ],
    examples: [
      {
        title: "Service booking for a workshop network",
        context:
          "Customers call to book, and advisors cannot see bay load across branches.",
        output:
          "Online booking, reminder messages, and a workshop schedule view.",
        benefit:
          "Bays are planned earlier, and customers receive consistent appointment handling.",
      },
    ],
    faqs: [
      {
        question: "Can a workshop start with booking and add parts later?",
        answer:
          "Yes. Booking and customer history are often the first useful release. Parts integration follows once the stock system can share reliable availability.",
      },
    ],
    relatedServices: [
      "web-development",
      "crm-development",
      "mobile-app-development",
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
