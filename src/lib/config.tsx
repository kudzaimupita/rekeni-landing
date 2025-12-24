import { Icons } from "@/components/icons";
import {
  BrainIcon,
  CodeIcon,
  GlobeIcon,
  PlugIcon,
  UsersIcon,
  ZapIcon,
  BoxIcon,
  LayersIcon,
  WrenchIcon,
  SparklesIcon,
  DatabaseIcon,
  ShieldIcon,
} from "lucide-react";

export const BLUR_FADE_DELAY = 0.15;

export const siteConfig = {
  name: "Servly",
  description: "The world's first framework-agnostic design system platform. Build UI components visually with prop drilling visualization, drag-and-drop flow builders for designers to create component logic and manage external props. Publish to a central registry and render in React, Vue, Svelte, Angular, or Solid with full TypeScript support. Design once. Run anywhere. No Figma. No code handoff. Just ship.",
  cta: "Get Started Free",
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
    // Primary Keywords
    "design system platform",
    "framework agnostic components",
    "visual component builder",
    "component registry",
    "design system tools",

    // Framework Keywords
    "react component library",
    "vue component library",
    "svelte components",
    "angular components",
    "solid components",

    // Feature Keywords
    "design tokens",
    "ui component builder",
    "design to code",
    "figma alternative",
    "storybook alternative",

    // Long-tail Keywords
    "how to build a design system",
    "design system for multiple frameworks",
    "share components between react and vue",
    "visual ui builder for developers",
    "design system management platform",

    // Brand Keywords
    "Servly",
    "Servly app",
    "Servly platform",
    "Servly components",
    "Servly design system",

    // Comparison Keywords
    "Servly vs Figma",
    "Servly vs Storybook",
    "Servly vs Bit",
    "framework agnostic design system",
    "universal component library",

    // Use Case Keywords
    "design system for startups",
    "enterprise design system",
    "agency component library",
    "white label components",
    "micro frontend components",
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
    title: "Design once.",
    titleExt: "Run anywhere.",
    description:
      "Build components visually, publish to a universal registry, render in any framework. Full TypeScript support.",
    cta: "Get Started Free",
    ctaDescription: "No credit card required.",
  },
  // Marketing taglines and value props
  taglines: {
    primary: "The Design System You Can Actually Afford",
    secondary: "Build once, evolve forever. Start with components, not compromises.",
    alternatives: [
      "Stop Rewriting Your Frontend",
      "Design Systems Without the Designer Tax",
      "Framework Divorce Insurance",
    ],
  },
  valueProps: [
    {
      headline: "Framework Divorce Insurance",
      description: "Switching from React to Vue? Your design system stays intact. Never rewrite your UI again.",
    },
    {
      headline: "Modern by Default, Not by Refactor",
      description: "Stay current with design trends without burning sprints on UI rewrites.",
    },
    {
      headline: "No Designer? No Problem.",
      description: "Professional-grade UI without the $120k/year designer. Set up once, scale infinitely.",
    },
    {
      headline: "Setup Once, Grow Forever",
      description: "Your components evolve with your stack, not despite it.",
    },
    {
      headline: "Prop Drilling in Seconds",
      description: "Visualize and manage component props with drag-and-drop. No more prop drilling nightmares.",
    },
    {
      headline: "Generate Styled Components or Use Runtime",
      description: "Choose your workflow—generate static code or use our lightweight runtime. Your call.",
    },
  ],
  whyServly: [
    "One component, every framework—React, Vue, Svelte, Angular, Solid",
    "Visual prop drilling and state flow visualization",
    "Designers can build component logic without code",
    "Full TypeScript support with autocomplete",
    "AI-native: works with Cursor, Copilot, and Claude",
    "Semantic versioning and rollback",
    "< 5KB runtime, cached locally",
    "Never worry about framework migrations again",
  ],
  benefits: {
    soloFounders: {
      pain: "Design systems feel premature when I'm just validating",
      solution: "Start with production-ready components. Add your design system later when it matters.",
    },
    smallTeams: {
      pain: "We rewrite our frontend every 18 months",
      solution: "Build once. We handle framework migrations.",
    },
    agencies: {
      pain: "Every client project starts from scratch",
      solution: "Your component library that works across all client stacks.",
    },
  },
  features: [
    {
      name: "Visual Component Builder",
      description:
        "Design components with drag-and-drop. Visualize prop drilling, state flow, and component relationships in real-time.",
      icon: <BrainIcon className="h-6 w-6" />,
    },
    {
      name: "Flow Builder for Designers",
      description:
        "Designers can create component logic visually. Drag and drop props, connect state, and build interactions without code.",
      icon: <BoxIcon className="h-6 w-6" />,
    },
    {
      name: "Framework Agnostic Runtime",
      description:
        "Render Servly components in any major framework. One component, every framework—React, Vue, Svelte, Angular, Solid.",
      icon: <LayersIcon className="h-6 w-6" />,
    },
    {
      name: "Developer CLI",
      description:
        "Generate typed component wrappers directly in your codebase. Full TypeScript support with autocomplete.",
      icon: <WrenchIcon className="h-6 w-6" />,
    },
    {
      name: "AI-Native Development",
      description:
        "Built-in AI context generation for modern development workflows. Works with Cursor, Copilot, and Claude.",
      icon: <SparklesIcon className="h-6 w-6" />,
    },
    {
      name: "Component Analytics",
      description:
        "Track component usage, performance, and errors across all deployments with detailed metrics.",
      icon: <DatabaseIcon className="h-6 w-6" />,
    },
  ],
  pricing: [
    {
      name: "Free",
      price: { monthly: "$0", yearly: "$0" },
      frequency: { monthly: "month", yearly: "year" },
      description:
        "Perfect for side projects, learning, and open source.",
      features: [
        "10 components",
        "1,000 renders/month",
        "Public components only",
        "Community support",
        "1 team member",
      ],
      cta: "Start Free",
    },
    {
      name: "Pro",
      price: { monthly: "$29", yearly: "$290" },
      frequency: { monthly: "month", yearly: "year" },
      description:
        "For freelancers, small teams, and startups.",
      features: [
        "100 components",
        "50,000 renders/month",
        "Private components",
        "Email support",
        "5 team members",
        "Analytics dashboard",
        "Custom domains",
      ],
      popular: true,
      cta: "Get Pro",
    },
    {
      name: "Team",
      price: { monthly: "$99", yearly: "$990" },
      frequency: { monthly: "month", yearly: "year" },
      description:
        "For growing teams, agencies, and mid-size companies.",
      features: [
        "500 components",
        "500,000 renders/month",
        "Private components",
        "Priority support",
        "20 team members",
        "Advanced analytics",
        "SSO integration",
        "Audit logs",
      ],
      cta: "Get Team",
    },
    {
      name: "Enterprise",
      price: { monthly: "Custom", yearly: "Custom" },
      frequency: { monthly: "", yearly: "" },
      description:
        "For large organizations and regulated industries.",
      features: [
        "Unlimited components",
        "Unlimited renders",
        "Private components",
        "Dedicated support",
        "Unlimited team members",
        "Custom SLA",
        "On-premise option",
        "Custom integrations",
        "Training & onboarding",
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
      text: "Servly cut our component development time by 60%. The visual builder is intuitive and the TypeScript support is excellent.",
      name: "Sarah Chen",
      company: "Frontend Lead at TechCorp",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      text: "We use Servly to maintain our design system across 12 different applications. It's been a game-changer for consistency.",
      name: "Marcus Johnson",
      company: "Design Systems Engineer at FinanceApp",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      text: "The AI context generation is brilliant. Our team uses Cursor and having component docs auto-generated saves hours.",
      name: "Emily Rodriguez",
      company: "Senior Developer at StartupXYZ",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      text: "We eliminated 3 separate component libraries and unified on Servly. Our design system is finally consistent.",
      name: "Jordan Lee",
      company: "Design Systems Lead, Fortune 500",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60",
    },
  ],
  internalBeta: {
    cta: 'Get Started Free',
    ctaDescription: 'No credit card required. Build your first component in minutes.'
  }
};

export type SiteConfig = typeof siteConfig;