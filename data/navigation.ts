export const primaryNav = [
  { href: "/services/", label: "Services" },
  { href: "/industries/", label: "Industries" },
  { href: "/projects/", label: "Our work" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

export const footerNav = {
  company: [
    { href: "/about/", label: "About" },
    { href: "/blog/", label: "Articles" },
    { href: "/projects/", label: "Our work" },
    { href: "/contact/", label: "Contact" },
    { href: "/quote/", label: "Request a quotation" },
  ],
  legal: [
    { href: "/privacy/", label: "Privacy policy" },
    { href: "/terms/", label: "Terms of use" },
  ],
} as const;
