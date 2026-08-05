export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavColumn = {
  title: string;
  items: NavItem[];
};

export type NavSection = {
  label: string;
  href: string;
  simple?: boolean;
  columns?: NavColumn[];
  featured?: {
    label: string;
    description: string;
    href: string;
  };
};

/** Rekeni site nav — all links go to real pages */
export const mainNav: NavSection[] = [
  {
    label: "Products",
    href: "/products",
    columns: [
      {
        title: "Control",
        items: [
          { label: "Smart Relay Mini", description: "Behind any light switch", href: "/products" },
          { label: "IR Blaster", description: "TV, AC, fan — one blaster", href: "/products" },
          { label: "Rekeni Hub", description: "The brain of your mesh", href: "/products" },
        ],
      },
      {
        title: "Sense",
        items: [
          { label: "Climate Sensor", description: "Temp, humidity, air quality", href: "/products" },
          { label: "Motion Sensor", description: "PIR + mmWave presence", href: "/products" },
          { label: "Door Sensor", description: "Open / close in an instant", href: "/products" },
        ],
      },
      {
        title: "Power & water",
        items: [
          { label: "Energy Monitor", description: "Every circuit, live cost", href: "/products" },
          { label: "Flow Sensor", description: "Leak alerts + usage", href: "/products" },
          { label: "Vision Hub", description: "4K AI, no subscription", href: "/products" },
        ],
      },
    ],
    featured: {
      label: "Full lineup",
      description: "Hardware for every system",
      href: "/products",
    },
  },
  {
    label: "Solutions",
    href: "/solutions",
    columns: [
      {
        title: "By space",
        items: [
          { label: "Homes", description: "Whole-home mesh in a day", href: "/solutions" },
          { label: "Estates", description: "Gates, cameras, energy", href: "/solutions" },
          { label: "Buildings", description: "Multi-floor control", href: "/solutions" },
        ],
      },
      {
        title: "By need",
        items: [
          { label: "Energy", description: "See every watt", href: "/solutions" },
          { label: "Security", description: "Local AI, no cloud tax", href: "/solutions" },
          { label: "Automation", description: "Scenes that just work", href: "/solutions" },
        ],
      },
    ],
  },
  { label: "Platform", href: "/platform", simple: true },
  {
    label: "Docs",
    href: "/docs",
    columns: [
      {
        title: "Guides",
        items: [
          { label: "Getting started", description: "Hub → devices → live", href: "/docs#getting-started" },
          { label: "Install manual", description: "Wiring & mounting", href: "/docs#install" },
          { label: "API reference", description: "Automate your mesh", href: "/docs#api" },
        ],
      },
    ],
  },
  {
    label: "Partners",
    href: "/partners",
    columns: [
      {
        title: "Grow with us",
        items: [
          { label: "Installers", description: "Book installs, earn margin", href: "/partners" },
          { label: "Integrators", description: "White-label the mesh", href: "/partners" },
          { label: "Distributors", description: "Stock the lineup", href: "/partners" },
        ],
      },
    ],
  },
  { label: "Blog", href: "/blog", simple: true },
  {
    label: "About",
    href: "/about",
    columns: [
      {
        title: "Company",
        items: [
          { label: "About Rekeni", description: "Hardware for every system", href: "/about" },
          { label: "Careers", description: "Join the team", href: "/about" },
          { label: "Newsroom", description: "Press & updates", href: "/blog" },
        ],
      },
    ],
  },
  {
    label: "Support",
    href: "/support",
    columns: [
      {
        title: "Help",
        items: [
          { label: "Help center", description: "Guides & FAQs", href: "/docs" },
          { label: "Book install", description: "Pro install near you", href: "/early-access" },
          { label: "Contact", description: "Talk to us", href: "/support" },
        ],
      },
    ],
  },
];
