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
  name: "servly",
  description: "The visual, AI-powered web app builder. Design like Figma, build full-stack apps with AI or manual control—controllers, DBs, auth, and more.",
  cta: "Start Building",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  keywords: [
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
    "Manual override"
  ],
  links: {
    email: "support@servly.com",
    twitter: "https://twitter.com/servlyapp",
    discord: "https://discord.gg/servly",
    github: "https://github.com/servly",
    instagram: "https://instagram.com/servlyapp",
  },
  hero: {
    title: "Continuous Iterations...",
    description:
      "Design, build, and deploy full-stack systems visually. Use AI to generate code, databases, and auth—or take full control.",
    cta: "Start Building",
    ctaDescription: "AI-powered, fully visual, always flexible.",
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
      description: "Get started with visual building and AI prompts. Perfect for makers and learners.",
      features: [
        "Unlimited visual editing",
        "Basic AI code generation",
        "Community support",
        "Export code anytime"
      ],
      cta: "Start Free",
    },
    {
      name: "Pro",
      price: { monthly: "$29", yearly: "$290" },
      frequency: { monthly: "month", yearly: "year" },
      description: "For professionals and teams building production apps.",
      features: [
        "Advanced AI code generation",
        "Team collaboration",
        "Database & auth designer",
        "Priority support",
        "Manual code editing",
        "Custom domains"
      ],
      cta: "Upgrade to Pro",
    },
    {
      name: "Enterprise",
      price: { monthly: "Custom", yearly: "Custom" },
      frequency: { monthly: "month", yearly: "year" },
      description: "Custom solutions for large organizations and agencies.",
      features: [
        "Dedicated onboarding",
        "Custom integrations",
        "On-prem deployment",
        "SLA & compliance",
        "Advanced permissions",
        "Premium support"
      ],
      popular: true,
      cta: "Contact Sales",
    },
  ],
  footer: {
    socialLinks: [
      {
        icon: <Icons.github className="h-5 w-5" />,
        url: "https://github.com/servly",
      },
      {
        icon: <Icons.twitter className="h-5 w-5" />,
        url: "https://twitter.com/servlyapp",
      },
    ],
    links: [
      { text: "Pricing", url: "#pricing" },
      { text: "Docs", url: "#docs" },
      { text: "Contact", url: "#contact" },
    ],
    bottomText: "© servly. All rights reserved.",
    brandText: "servly",
  },
  testimonials: [
    {
      id: 1,
      text: "servly let us build a full-stack SaaS in days, not months. The Figma-like interface is a game changer!",
      name: "Alex Kim",
      company: "LaunchPad Apps",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 2,
      text: "We love the freedom to use AI or go manual. servly is the future of app development.",
      name: "Priya Singh",
      company: "NextGen Devs",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 3,
      text: "No more handoff headaches—designers and engineers work together in servly.",
      name: "Jordan Lee",
      company: "CollabWorks",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=60",
    },
    {
      id: 4,
      text: "The AI prompt-to-code is magic, but I love that I can always tweak the code myself.",
      name: "Morgan Chen",
      company: "IndieApps",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&auto=format&fit=crop&q=60",
    },
  ],
};

export type SiteConfig = typeof siteConfig;
