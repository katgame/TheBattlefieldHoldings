export type ServiceNav = {
  slug: string;
  title: string;
  short: string;
};

export const services: ServiceNav[] = [
  {
    slug: "integrated-marketing-communications",
    title: "Integrated Marketing & Communications",
    short: "Brand, campaigns, and stakeholder engagement",
  },
  {
    slug: "digital-web-solutions",
    title: "Digital & Web Solutions",
    short: "Websites, platforms, and digital products",
  },
  {
    slug: "ict-services",
    title: "ICT Services",
    short: "Infrastructure, support, and technology delivery",
  },
  {
    slug: "events-activations",
    title: "Events & Activations",
    short: "Experiences that move audiences to action",
  },
  {
    slug: "strategy-compliance-advisory",
    title: "Strategy, Compliance & Advisory",
    short: "Governance, risk, and strategic counsel",
  },
  {
    slug: "trade-supply-business-support",
    title: "Trade, Supply & Business Support",
    short: "Supply chains, trade enablement, and execution",
  },
];

export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", mega: true as const },
  { href: "/solutions", label: "Solutions" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;
