export const primaryNav = [
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Our work" },
  { href: "/industries/", label: "Industries" },
  { href: "/contact/", label: "Contact" },
] as const;

export const footerNav = {
  company: [
    { href: "/about/", label: "About" },
    { href: "/work/", label: "Our work" },
    { href: "/blog/", label: "Articles" },
    { href: "/contact/", label: "Contact" },
    { href: "/quote/", label: "Request a quotation" },
  ],
  legal: [
    { href: "/privacy/", label: "Privacy policy" },
    { href: "/terms/", label: "Terms of use" },
  ],
} as const;
