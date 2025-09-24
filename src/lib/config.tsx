import { Icons } from "@/components/icons";
import {
  BrainIcon,
  CodeIcon,
  GlobeIcon,
  PlugIcon,
  UsersIcon,
  ZapIcon,
} from "lucide-react";

export const BLUR_FADE_DELAY = 0.15;

export const siteConfig = {
  name: "Servly",
  description: "Servly App is the leading AI platform and visual development platform for production-ready web development in 2025. Build enterprise-grade business applications with Figma-style app development, AI execution maps for complete transparency, and full-stack AI web builder capabilities including visual database modeling, auth system builder, and backend controller development. Perfect for mid-market development teams, SaaS company development tools, and agency client app builders who need advanced no-code platform solutions beyond basic ai web app builders. Our visual programming with AI control bridges the design-development gap through transparent AI code generation that shows exactly how to build apps with AI transparency, step by step. Unlike black-box AI development tools, this production AI development platform delivers granular control over custom business application development without coding limits - from visual web development platform features and real-time app development to scalable AI app deployment. Essential for B2B app development platform needs, CTO-approved development tools, and VP engineering development platform requirements demanding enterprise AI development solutions with complete AI development transparency and production-grade AI tools for professional teams building beyond no-code limitations.",
  cta: "Start Building",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  // keywords: [
  //   "Servly",
  //   "AI web app builder",
  //   "Figma for apps",
  //   "Visual programming",
  //   "Full-stack automation",
  //   "No-code",
  //   "Low-code",
  //   "Manual coding",
  //   "AI code generation",
  //   "Database designer",
  //   "Auth system",
  //   "Controller builder",
  //   "App builder",
  //   "Prompt to code",
  //   "Manual override",
  // ],
  keywords: [
    // Primary AI Transparency Keywords (Unique Market Position)
    "AI transparency platform",
    "AI development transparency",
    "Transparent AI web development",
    "AI execution maps",
    "Controllable AI development",
    "AI with complete control",
    "Production AI transparency",
    "Transparent AI app builder",

    // Production-Ready Differentiators (vs Competitors)
    "Production-ready AI web builder",
    "Production AI development platform",
    "Enterprise AI web development",
    "Scalable AI app development",
    "Production-grade AI tools",
    "Business-ready AI platform",
    "Production web app builder",

    // Visual Development Trending (220% Growth)
    "Visual development platform",
    "Visual AI development",
    "Visual web development platform",
    "Visual programming with AI",
    "Figma-style app builder",
    "Visual full-stack development",
    "Design-to-code platform",
    "Visual app development tool",

    // Voice Search Optimized Phrases (50% Daily Usage)
    "How to build apps with AI transparency",
    "Best visual AI development platform",
    "What is AI execution mapping",
    "How to control AI code generation",
    "Visual web builder with AI",
    "AI app builder with transparency",

    // Zero-Click Optimization Keywords (60% of Searches)
    "AI web development tutorial",
    "Visual app builder comparison 2025",
    "Full-stack AI platform features",
    "Enterprise AI development solution",
    "B2B application builder with AI",
    "AI development platform guide",

    // Long-Tail High-Intent (1.76x More Clicks)
    "Visual web development platform for mid-market companies",
    "AI-powered full-stack builder with execution transparency",
    "Figma-style app development with production deployment",
    "B2B team collaboration web application builder",
    "Enterprise-grade visual programming with AI assistance",
    "Custom business application development without coding limits",
    "Professional AI web development with complete control",

    // Servly specific
    "Servly",
    "AI web app builder",
    "Figma for apps",
    "Visual programming",
    "Full-stack automation",
    "No-code",
    "Low-code",
    "Manual coding",
    "AI code generation",
    "Database designer",
    "Auth system",
    "Controller builder",
    "App builder",
    "Prompt to code",
    "Manual override",

    // Brand Name & Misspellings
    "Servly",
    "Sevly",
    "Servley",
    "Servily",
    "Serverely",
    "Servley app",
    "Sevly app",
    "Servily app",

    // Brand Product Variations  
    "Servly App",
    "Servly Studio",
    "Servly Builder",
    "Servly App Builder",
    "Servly Platform",
    "Servly Web Builder",
    "Servly AI Builder",
    "Servly Development Platform",
    "Servly Visual Builder",
    "Servly Full Stack",

    // Servly + Core Features
    "Servly execution maps",
    "Servly AI transparency",
    "Servly visual development",
    "Servly production ready",
    "Servly controller UI",
    "Servly database designer",
    "Servly auth system",
    "Servly real-time apps",
    "Servly custom components",
    "Servly backend logic",

    // Servly Comparisons
    "Servly vs Webflow",
    "Servly vs Bubble",
    "Servly vs Retool",
    "Servly vs Figma",
    "Servly vs Lovable",
    "Servly vs Bolt AI",
    "Servly vs Framer",
    "Servly alternative",
    "Servly competitor",
    "Servly comparison",

    // Servly Use Cases
    "Servly for agencies",
    "Servly for SaaS",
    "Servly for startups",
    "Servly for mid-market",
    "Servly for enterprises",
    "Servly for B2B",
    "Servly for teams",
    "Servly for CTOs",

    // Servly Reviews & Research
    "Servly review",
    "Servly pricing",
    "Servly features",
    "Servly tutorial",
    "Servly demo",
    "Servly documentation",
    "Servly getting started",
    "Servly examples",
    "Servly case study",
    "Servly testimonial",

    // Servly Technical Terms
    "Servly.app",
    "Servly API",
    "Servly integration",
    "Servly deployment",
    "Servly hosting",
    "Servly templates",
    "Servly components",
    "Servly workflow",
    "Servly automation",
    "Servly collaboration",

    // Long-tail Servly Phrases
    "What is Servly app builder",
    "How to use Servly platform",
    "Servly web development tutorial",
    "Servly AI execution maps explained",
    "Best features of Servly builder",
    "Servly production deployment guide",
    "Servly visual programming tutorial",
    "Servly vs other AI builders comparison",

    // Competitive Alternative Keywords
    "Figma alternative with backend",
    "Webflow for complex applications",
    "Retool alternative visual builder",
    "Better than Bubble for production",
    "Lovable alternative with control",
    "Professional Framer alternative",
    "Advanced no-code platform",
    "Beyond Bolt AI limitations",

    // Target Market Specific
    "Mid-market development platform",
    "SaaS company development tools",
    "Agency client app builder",
    "B2B app development platform",
    "Team collaboration app builder",
    "Enterprise app development control",
    "CTO-approved development tools",
    "VP engineering development platform",

    // Technical Feature Keywords
    "Full-stack AI web builder",
    "Database designer with AI",
    "Auth system builder",
    "Controller builder platform",
    "Real-time app development",
    "Custom component AI generation",
    "Visual data modeling",
    "Backend logic builder",

    // Problem-Solution Keywords
    "Eliminate design-code handoffs",
    "Design developer collaboration tool",
    "Bridge design development gap",
    "Visual design to working app",
    "No-code with manual override",
    "Low-code with full control",
    "AI code generation with transparency",

    // Search Intent Optimization
    "AI overview optimization platform",
    "Search everywhere development tool",
    "AI answer engine builder",
    "Generative AI web development",
    "AI search visibility tool",
    "Search intent AI builder",

    // Trending 2025 Keywords
    "AI web app builder 2025",
    "Visual development trends 2025",
    "Production AI tools 2025",
    "Enterprise AI builder 2025",
    "Full-stack AI development 2025",
    "Web development AI transparency 2025"
  ],
  links: {
    email: "support@servly.app",
    twitter: "https://x.com/servly_app",
    discord: "https://discord.gg/servly",
    github: "https://github.com/servlyapp",
    instagram: "https://instagram.com/servly_app",
    linkedin: "https://www.linkedin.com/company/servlyapp",
  },
  hero: {
    title: "Imagination",
    titleExt: "without Limits.",
    description:
      "Whether prototyping with AI or building the next unicorn, Servly gives you control over the full stack. Total control over AI, visual design, backend logic, and data modeling ",
    // description:
    //   "Whether you're prototyping with AI or building the next unicorn, Servly is the unified environment where your entire stack comes together. Total control over AI generation, visual design, backend logic, and data modeling ",
    // description:
    //   "Pretty interfaces are easy. Servly builds the hard parts too. Real-time updates, business logic, data modeling... all in one platform.",
    // description:"Design the vibe, deliver the experience. Full-stack apps that look gorgeous and actually work. No compromise required.",
    // description:"Vibe gets attention. Functionality keeps it. Design stunning interfaces backed by serious infrastructure—WebSockets, APIs, databases included.",
    cta: "Build Something Great",
    // cta:"Ship Something Real",
    // cta:"Get Beyond Vibe",
    ctaDescription: "The unified path to production.",
  },
  features: [
    {
      name: "Visual App Builder",
      description:
        "Drag, drop, and design your app visually—just like Figma, but for production-ready code.",
      icon: <BrainIcon className="h-6 w-6" />,
    },
    {
      name: "AI Code Generation",
      description:
        "Describe what you want in plain language. servly generates controllers, DBs, auth, and more.",
      icon: <ZapIcon className="h-6 w-6" />,
    },
    {
      name: "Manual Override",
      description:
        "Take control at any time. Edit, extend, or replace AI-generated code with your own.",
      icon: <CodeIcon className="h-6 w-6" />,
    },
    {
      name: "Full-Stack Automation",
      description:
        "From UI to backend, servly builds everything—controllers, databases, authentication, and more.",
      icon: <PlugIcon className="h-6 w-6" />,
    },
    {
      name: "Database Designer",
      description:
        "Visually design and manage your app's data models and relationships.",
      icon: <GlobeIcon className="h-6 w-6" />,
    },
    {
      name: "Secure Auth & Permissions",
      description:
        "Add authentication and fine-grained permissions with a click or a prompt.",
      icon: <UsersIcon className="h-6 w-6" />,
    },
  ],
  pricing: [
    {
      name: "Free",
      price: { monthly: "$0", yearly: "$0" },
      frequency: { monthly: "month", yearly: "year" },
      description:
        "Individual developers, learning, prototypes. Build with unlimited views.",
      features: [
        "3 Deployed Applications",
        "Unlimited Views",
        "15 Total Controllers",
        "3 Team Members",
        "5 Resources/Plugins",
        "1 GB Storage",
        "10K API Calls/month",
        "Limited AI credits",
        "Community Support",
      ],
      cta: "Start Free",
    },
    {
      name: "Basic",
      price: { monthly: "$19", yearly: "$190" },
      frequency: { monthly: "month", yearly: "year" },
      description:
        "Small teams starting production apps with backups and marketplace.",
      features: [
        "5 Deployed Applications",
        "Unlimited Views",
        "75 Total Controllers",
        "10 Team Members",
        "20 Resources/Plugins",
        "5 GB Storage",
        "50K API Calls/month",
        "1M AI tokens/month",
        "Automated Backups",
        "Email Support",
      ],
      popular: true,
      cta: "Get Basic",
    },
    {
      name: "Pro",
      price: { monthly: "$199", yearly: "$1,990" },
      frequency: { monthly: "month", yearly: "year" },
      description:
        "Growing teams with multiple applications. Priority support & RBAC.",
      features: [
        "15 Deployed Applications",
        "Unlimited Views",
        "300 Total Controllers",
        "25 Team Members",
        "75 Resources/Plugins",
        "25 GB Storage",
        "250K API Calls/month",
        "1M AI tokens/month",
        "Unlimited Custom Domains",
        "Priority Support",
        "Advanced Analytics",
        "Role-Based Access Control",
      ],
      cta: "Go Pro",
    },
    {
      name: "Business",
      price: { monthly: "$599", yearly: "$5,990" },
      frequency: { monthly: "month", yearly: "year" },
      description:
        "Large teams and enterprise features. SSO, audit logs, and white labeling.",
      features: [
        "50 Deployed Applications",
        "Unlimited Views",
        "1,500 Total Controllers",
        "100 Team Members",
        "300 Resources/Plugins",
        "100 GB Storage",
        "1M API Calls/month",
        "1M AI tokens/month",
        "SSO Integration",
        "Audit Logs",
        "SLA Guarantee",
        "Phone & Video Support",
      ],
      cta: "Get Business",
    },
    {
      name: "Enterprise",
      price: { monthly: "Custom", yearly: "Custom" },
      frequency: { monthly: "", yearly: "" },
      description:
        "Custom requirements, dedicated support, and unlimited everything.",
      features: [
        "Unlimited Deployed Applications",
        "Unlimited Views",
        "Unlimited Controllers",
        "Unlimited Team Members",
        "Custom Storage Allocation",
        "Custom API Limits",
        "Custom AI Token Allocation",
        "Dedicated Support Representative",
        "Custom Integrations",
        "On-premise Deployment Options",
        "Training & Onboarding",
      ],
      enterprise: true,
      cta: "Contact Sales",
    },
  ],
  footer: {
    socialLinks: [
      {
        icon: <Icons.github className="h-5 w-5" />,
        url: "https://github.com/servlyapp",
      },
      // {
      //   icon: <Icons.twitter className="h-5 w-5" />,
      //   url: "https://x.com/servly_app",
      // },
      {
        icon: <Icons.instagram className="h-5 w-5" />,
        url: "https://instagram.com/servly_app",
      },
      {
        icon: <Icons.linkedin className="h-5 w-5" />,
        url: "https://www.linkedin.com/company/servlyapp",
      },
    ],
    links: [
      // { text: "Pricing", url: "#pricing" },
      // { text: "Docs", url: "#docs" },
      { text: "Our Studio", url: "https://studio.servly.app" },
      { text: "Legal", url: "https://legal.servly.app/terms" },
      {
        text: "Contact",
        url: `https://mail.google.com/mail/?view=cm&fs=1&to=support@servly.app&su=Product%20Inquiry%20-%20Request%20for%20Information&body=Hi%20Servly%20Team%2C%0A%0AI%20hope%20this%20email%20finds%20you%20well.%20I%20am%20reaching%20out%20to%20inquire%20about%20your%20product%20and%20would%20appreciate%20more%20information%20regarding%3A%0A%0A-%20Features%20and%20capabilities%0A-%20Pricing%20options%0A-%20Implementation%20process%0A%0AI%20would%20be%20happy%20to%20schedule%20a%20call%20to%20discuss%20how%20your%20solution%20might%20fit%20our%20needs.%0A%0AThank%20you%20for%20your%20time%20and%20I%20look%20forward%20to%20hearing%20from%20you.%0A%0ABest%20regards`,
      },
    ],
    bottomText: "© Servly. All rights reserved.",
    brandText: "",
  },
  testimonials: [
    {
      id: 1,
      text: "Servly let us build a full-stack SaaS in days, not months. The Figma-like interface is a game changer!",
      name: "Alex Kim",
      company: "LaunchPad Apps",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      text: "We love the freedom to use AI or go manual. Servly is the future of app development.",
      name: "Priya Singh",
      company: "NextGen Devs",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      text: "No more handoff headaches—designers and engineers work together in Servly.",
      name: "Jordan Lee",
      company: "CollabWorks",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      text: "The AI prompt-to-code is magic, but I love that I can always tweak the code myself.",
      name: "Morgan Chen",
      company: "IndieApps",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60",
    },
  ],
  internalBeta: {
    cta: 'Early Access',
    ctaDescription: 'We are Choosing Our First 100 Users.Apply Now.'
  }
};

export type SiteConfig = typeof siteConfig;