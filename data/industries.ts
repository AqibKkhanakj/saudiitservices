export type Industry = {
  slug: string;
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  relatedServices: string[];
};

export const industries: Industry[] = [
  {
    slug: "retail",
    title: "Retail",
    summary:
      "Digital channels, inventory visibility, and customer systems for retailers operating in Saudi cities and online.",
    seoTitle: "IT Solutions for Retail Businesses in Saudi Arabia",
    seoDescription:
      "Software, e-commerce, CRM, and analytics for retail companies in Saudi Arabia. Practical IT solutions for stores, catalogues, and omnichannel operations.",
    intro: [
      "Retailers in Saudi Arabia often manage stores, marketplaces, social selling, and seasonal demand at the same time. Technology has to keep product, price, stock, and customer communication consistent.",
      "We support retail organisations with websites, mobile experiences, CRM, inventory-related integrations, and reporting that branch and head-office teams can use.",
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
    relatedServices: [
      "web-development",
      "crm-development",
      "business-intelligence",
    ],
  },
  {
    slug: "logistics",
    title: "Logistics",
    summary:
      "Operational software, tracking, and integration for logistics and supply-chain teams across the Kingdom.",
    seoTitle: "IT Solutions for Logistics Companies in Saudi Arabia",
    seoDescription:
      "Logistics software, mobile operations apps, and system integration for transport and supply-chain companies in Saudi Arabia.",
    intro: [
      "Logistics performance depends on timely information: job status, proof of delivery, exceptions, and customer communication. Manual dispatch updates do not scale across cities such as Riyadh, Jeddah, Dammam, and Jubail.",
      "We help logistics operators connect customer requests, field activity, and back-office systems so operations managers can see work as it happens.",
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
      "Administrative, scheduling, and reporting systems for clinics and healthcare groups in Saudi Arabia.",
    seoTitle: "IT Solutions for Healthcare Organisations in Saudi Arabia",
    seoDescription:
      "Healthcare IT solutions in Saudi Arabia for scheduling, patient communication, operations, and reporting. Administrative software for clinics and healthcare groups.",
    intro: [
      "Healthcare organisations need reliable administration: appointments, patient communication, staff coordination, billing support, and management reporting. Technology should reduce friction for staff and patients while respecting privacy and access control.",
      "We focus on operational and digital-channel systems. Clinical device or regulated medical-software claims are outside the scope of this website.",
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
      "Hospitality software, booking websites, guest apps, and operations systems for hotels and hospitality businesses in Saudi Arabia.",
    intro: [
      "Hospitality in Makkah, Madinah, Jeddah, Riyadh, and other destinations depends on timely guest communication and coordinated operations. Demand can change quickly around seasons, events, and weekends.",
      "We support hospitality teams with websites, booking journeys, guest-service tools, and reporting that helps managers prepare for occupancy peaks.",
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
      "ERP support, operational visibility, and data platforms for manufacturers and industrial suppliers in the Kingdom.",
    seoTitle: "IT Solutions for Manufacturing Companies in Saudi Arabia",
    seoDescription:
      "Manufacturing IT solutions in Saudi Arabia, including ERP, production visibility, integration, and analytics for industrial companies in KSA.",
    intro: [
      "Manufacturers and industrial suppliers need dependable information across procurement, production, quality, maintenance, and finance. Spreadsheet control becomes risky as volumes, sites, or customer requirements increase.",
      "We support manufacturing organisations with ERP-related work, custom operational tools, integration, and analytics that connect plant activity to commercial decisions.",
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
        description:
          "Align purchasing, stock, production orders, and costing.",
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
      "CRM, project systems, client portals, and websites for professional services firms in Saudi Arabia, including consultancies and B2B practices.",
    intro: [
      "Professional services firms sell expertise and delivery capacity. Their systems need to support opportunity management, proposal quality, project control, time or milestone tracking, and a credible digital presence.",
      "We help firms in Riyadh and across Saudi Arabia present their services clearly and run client work with better commercial and delivery visibility.",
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
        description:
          "Track opportunities, stakeholders, and next actions.",
      },
      {
        title: "Project and client portals",
        description:
          "Give delivery teams and clients a controlled place to share status and documents.",
      },
    ],
    relatedServices: [
      "crm-development",
      "web-development",
      "it-project-management",
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
