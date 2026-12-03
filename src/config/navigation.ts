export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

/**
 * Phase 3 uses real public routes. Detail pages live under /notices,
 * /events and /gallery.
 */
export const primaryNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Staff", href: "/faculty" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Notices", href: "/notices" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const exploreLinks: NavItem[] = [
  {
    label: "Admissions",
    href: "/admissions",
    description: "How to apply, documents and the enquiry form",
  },
  {
    label: "Academics",
    href: "/academics",
    description: "Classes, subject groups and learning pathways",
  },
  {
    label: "Our staff",
    href: "/faculty",
    description: "The principal and the teaching team",
  },
  {
    label: "Notices",
    href: "/notices",
    description: "Circulars, exam schedules and school updates",
  },
  {
    label: "Gallery",
    href: "/gallery",
    description: "Photographs from events and campus life",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Address, phone, map and enquiries",
  },
];

export const footerLinks = {
  school: [
    { label: "About the school", href: "/about" },
    { label: "Academics", href: "/academics" },
    { label: "Admissions", href: "/admissions" },
    { label: "Faculty", href: "/faculty" },
    { label: "Notices", href: "/notices" },
    { label: "Events", href: "/events" },
    { label: "Gallery", href: "/gallery" },
    { label: "Downloads", href: "/downloads" },
  ],
  support: [
    { label: "Contact", href: "/contact" },
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms and conditions", href: "/terms" },
  ],
};
